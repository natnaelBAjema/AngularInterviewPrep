# 02 — Components, RxJS, Feature State, and Routing

## Goal
Be able to design and explain a complete Angular feature instead of only isolated services/components.

This topic prepares you for Challenge 02: a full Product Catalog experience.

# 1. Container vs presentational components

A container/page component owns feature orchestration: route state, feature state, loading/error state, and calls into a facade or data-access boundary.

A presentational component focuses on rendering inputs and emitting user intent through outputs. It should not need to know where data came from.

Example mental model:

```text
ProductCatalogPage
   ↓ inputs
ProductGrid
   ↑ outputs
```

Benefits:
- easier testing
- reusable UI
- smaller component responsibilities
- API/state mechanics stay out of presentation

Do not force every component into this pattern. Small components can remain self-contained when separation provides no value.

# 2. Inputs and outputs

Modern Angular supports signal-based inputs/outputs as well as decorator-based APIs.

Use inputs for data flowing into a child and outputs for events/user intent flowing back to the parent.

Avoid mutating parent-owned objects in the child. Treat inputs as read-only contracts.

# 3. RxJS search pattern

For search-as-you-type:

```text
FormControl.valueChanges
  → debounceTime
  → distinctUntilChanged
  → switchMap
  → API
```

`switchMap` is usually appropriate because only the latest search matters. A newer search unsubscribes from the previous inner request.

# 4. switchMap vs mergeMap vs concatMap vs exhaustMap

## switchMap
Latest wins. Cancels/unsubscribes from the previous inner stream.

Good for:
- search
- route-parameter-driven loads
- filters where old results are irrelevant

## mergeMap
Runs inner operations concurrently.

Good for:
- independent operations that may complete in any order

Be careful with writes if ordering matters.

## concatMap
Queues operations and executes them in order.

Good for:
- ordered saves
- sequential workflows

## exhaustMap
Ignores new source emissions while the current inner operation is running.

Good for:
- preventing repeated submit/login clicks

# 5. AsyncPipe and subscription ownership

Prefer template consumption through `AsyncPipe` when possible because Angular manages the subscription lifecycle.

If an imperative subscription is required, modern Angular provides lifecycle-aware approaches such as `takeUntilDestroyed`.

The senior-level point is not "never subscribe". It is: know who owns the subscription and how it is cleaned up.

# 6. Feature facade/state

A facade can expose a UI-oriented API:

```text
products
loading
error
total
query
page

search(query)
nextPage()
previousPage()
retry()
```

The component should not need to know whether the facade internally uses RxJS, signals, NgRx, or another state solution.

For Challenge 02, use a lightweight facade/state service. Do not add NgRx yet.

# 7. Signals vs RxJS

Signals are excellent for synchronous state and derived UI state.

RxJS is excellent for asynchronous streams and orchestration.

A feature can use both:

```text
Form valueChanges (RxJS)
       ↓
switchMap API orchestration
       ↓
update feature signals
       ↓
computed derived UI state
```

Do not claim that signals replace RxJS.

# 8. Routing and lazy loading

Large features should generally be lazy-loadable so application startup does not eagerly load code for routes the user may never visit.

A product feature can expose routes such as:

```text
/products
/products/:id
```

The application route can lazy-load the feature route definition.

# 9. Loading, empty, and error states

A production list page has more states than "data exists":

```text
initial/loading
success with data
success empty
error
```

These should be explicit, not inferred from `products.length === 0` alone. An empty list during loading is not the same as a completed request with zero products.

# Interview questions and answers

## Q1. What is the difference between a container and presentational component?

A container coordinates feature behavior and data while a presentational component renders inputs and emits user actions. The pattern reduces coupling between UI and data/state implementation, improves testability, and allows presentation to be reused. I use it when there is meaningful orchestration rather than applying it mechanically to every component.

## Q2. Why use `switchMap` for type-ahead search?

Each new query makes the previous query irrelevant. `switchMap` switches to the latest inner observable and unsubscribes from the previous request, preventing stale results from winning a race. I usually pair it with `debounceTime` and `distinctUntilChanged`.

## Q3. When would `mergeMap` be better?

When each emitted operation is independent and all of them should complete, potentially concurrently. For example, sending independent telemetry events or loading unrelated resources. I would avoid it for ordered writes unless concurrency is explicitly acceptable.

## Q4. Why not subscribe inside the component for every request?

Repeated imperative subscriptions make lifecycle management and composition harder. For streams displayed by templates, `AsyncPipe` is usually simpler. For imperative effects, I subscribe deliberately and tie cleanup to component destruction. The goal is explicit ownership, not a blanket ban on `subscribe()`.

## Q5. When should a component use signals?

For local or feature UI state that is synchronous and derives naturally from other state: selected item, filter state, loading flags, computed totals, etc. RxJS remains useful for async/event orchestration such as HTTP, router streams, and complex operator pipelines.

## Q6. Why introduce a facade?

When the UI needs a stable feature-oriented API and would otherwise know too much about HTTP, caching, state, or orchestration. A facade reduces coupling and lets the internal state implementation change without rewriting every component. I would not add it if it only forwards one trivial service call.

## Q7. What is lazy loading?

Loading a feature's code only when its route is requested rather than putting all feature code into the initial application bundle. It improves startup performance and creates clearer feature boundaries. Standalone Angular makes route-level lazy loading straightforward.

## Q8. How do you represent loading and empty states correctly?

I model loading explicitly. `products=[]` cannot tell me whether the request is still running or completed with no results. I maintain a loading/request status and only show the empty state after a successful completed request has zero items.

## Q9. Should a child component call ProductService directly?

Usually not if it is a presentational component. It should receive products as input and emit actions such as `productSelected`. A page/container/facade should own product data access. A feature-specific smart component can call a service when that is intentionally its responsibility, but UI building blocks should remain decoupled.

## Q10. BehaviorSubject or signal for feature state?

Either can work. BehaviorSubject fits RxJS-centric state and composes directly with other streams. Signals provide simple synchronous reads, updates, and computed state with strong template integration. I choose based on the surrounding architecture rather than mixing approaches randomly. Modern Angular feature state often benefits from signals while RxJS remains at async boundaries.

# Senior scenarios

## Multiple filters change at once. How do you avoid duplicate API requests?

Represent filter state as one query model or combine streams, debounce where appropriate, use structural equality/distinct comparison, then perform one `switchMap` from the resulting query state. Avoid separate independent subscriptions that each trigger the same endpoint.

## User navigates from product 1 to product 2 before product 1 loads.

Drive the request from the route-parameter stream and use `switchMap`. The product-1 request becomes irrelevant and is unsubscribed when route ID 2 arrives.

## Product list is used in two pages. Shared component or shared state?

Those solve different problems. If the rendering is reusable, extract a presentational component. If the pages need the same live product state/cache, consider a shared feature state boundary. Do not make state global merely because a UI component is reused.
