# Challenge 02 — Enterprise Product Catalog Feature

## Interview scenario

You joined a team building a large Angular commerce application. Challenge 01 created the product data-access service. Your next assignment is not one isolated component: build the first complete vertical slice of the Products feature.

The feature must support:

- lazy-loaded routing
- product list page
- reusable product-card/grid presentation
- debounced search
- server pagination
- product detail route
- loading/error/empty states
- lightweight feature facade/state
- modern Angular component patterns
- clean separation between page, presentation, state, and data-access

Do **not** add NgRx yet. The point is to understand the architecture before introducing a state library.

# Part 0 — Refactor Challenge 01

Before adding new behavior, make the review fixes from `reviews/challenge-01-review.md`:

- numeric product ID
- `private readonly` dependencies/config
- `HttpParams`
- singular `Review` model
- formatting

# Part 1 — Feature architecture

Build a cohesive Products feature. A possible structure is:

```text
features/products/
├── data-access/
│   └── product.service.ts
├── models/
│   └── product.model.ts
├── state/
│   └── product.facade.ts
├── pages/
│   ├── product-catalog-page/
│   └── product-detail-page/
├── components/
│   ├── product-grid/
│   └── product-card/
└── products.routes.ts
```

You may adjust names if you can explain the reasoning.

# Part 2 — Lazy-loaded routes

Configure application routing so the Products feature is lazy-loaded.

Required routes:

```text
/products
/products/:id
```

Requirements:

- `/products` displays the catalog page.
- `/products/:id` displays product detail.
- Do not eagerly import the product page into the root application route if the feature can be lazy-loaded.
- Invalid/missing product handling should not crash the app.

# Part 3 — Product catalog page

The catalog page is the smart/container boundary.

It must provide:

- search input
- current page information
- previous/next pagination actions
- loading state
- API error state with Retry
- empty-result state
- rendered product grid when data exists

The page should **not** manually build HTTP URLs or directly know DummyJSON endpoint details.

# Part 4 — Search with RxJS

Implement type-ahead product search.

Requirements:

- use a `FormControl`
- listen to `valueChanges`
- wait approximately 300–500 ms after typing stops
- avoid repeating the same query
- cancel/switch away from outdated requests
- trim search input
- an empty query should return to the normal paginated product list
- no nested subscriptions

You should be able to explain why this pipeline uses:

- `debounceTime`
- `distinctUntilChanged`
- `switchMap`

## Race-condition test

Imagine:

```text
lap
lapt
laptop
```

The `lap` request is slow and finishes after `laptop`.

Your UI must not replace the latest `laptop` results with stale `lap` results.

# Part 5 — Server pagination

Use DummyJSON `limit` and `skip` rather than downloading every product and slicing locally.

Requirements:

- default page size: 10
- calculate `skip` from page/page size
- disable Previous on first page
- disable Next when there are no more records
- reset to first page when search query changes
- keep pagination logic outside the product-card component

Be prepared to explain offset pagination vs cursor pagination.

# Part 6 — Presentational product components

Create reusable presentation components.

## ProductGrid

Responsibilities:

- receive product data as input
- render product cards
- emit selection/navigation intent if needed
- no HttpClient
- no API URL knowledge

## ProductCard

Display at minimum:

- image
- title
- category
- price
- rating
- stock status

It should receive a product through an input.

Prefer modern standalone component APIs where appropriate.

# Part 7 — Product facade / feature state

Introduce a lightweight `ProductFacade` (or equivalently named feature-state service).

Its public API should make sense to the UI, for example:

```text
products
loading
error
total
page
pageSize
searchQuery

loadProducts()
setSearchQuery(query)
nextPage()
previousPage()
retry()
```

You decide whether the exposed state is primarily Signals, Observables, or a deliberate combination.

## Important

Do not make the facade a class containing only one-line pass-through methods to `ProductService`. It should own meaningful feature orchestration/state.

Be able to justify:

- why the facade exists
- which state belongs there
- which logic stays in ProductService
- which logic stays in components

# Part 8 — Product detail page

For `/products/:id`:

- obtain the ID from the router
- fetch the selected product
- display loading/error/product states
- handle route ID changes correctly
- avoid a subscription leak

Senior expectation: if route parameters change while the same component instance is reused, your implementation still loads the correct product.

# Part 9 — Derived state

Add at least two derived pieces of state without storing duplicated values unnecessarily.

Examples:

- `hasNextPage`
- `hasPreviousPage`
- `isEmpty`
- `displayedRange`
- `resultCountLabel`

If using signals, prefer `computed()` for derived values.

If using RxJS, prefer mapped/combined streams instead of manually synchronizing duplicated fields.

# Part 10 — Error design

Do not just `console.log(error)`.

The page should expose a user-visible error state and Retry action.

Think about the architecture:

```text
HTTP error
  ↓
data-access / normalization
  ↓
facade feature state
  ↓
page displays error
```

Do not add a global interceptor merely to satisfy this requirement. We will introduce global HTTP patterns later.

# Part 11 — Lifecycle and subscription management

Your solution should avoid unmanaged long-lived subscriptions.

Preferred options include:

- `AsyncPipe`
- signals
- `takeUntilDestroyed`

Be ready to identify exactly which layer owns every explicit subscription.

# Part 12 — UI quality

This is not a CSS interview, but make the page usable:

- responsive product layout
- visible search box
- understandable loading/error/empty states
- pagination controls
- product cards that can navigate to details

Do not spend most of the challenge on styling.

# Required patterns covered by this challenge

By completion, you should have practiced:

1. Feature-based architecture
2. Standalone components
3. Dependency injection
4. Container/presentational pattern
5. Data-access service pattern
6. Facade / feature-state pattern
7. RxJS composition
8. `switchMap` cancellation behavior
9. Reactive Forms
10. Signals or Observable state
11. Derived state
12. Lazy-loaded routing
13. Route parameters
14. Loading/error/empty state design
15. Server pagination
16. Component input/output communication
17. Subscription lifecycle management
18. Environment/config separation
19. TypeScript API contracts
20. Separation of concerns

# Before coding — interview questions

Try answering these verbally before opening the editor. The answer key is in `interview/02-components-rxjs-feature-state.md`.

1. Container vs presentational component?
2. Why `switchMap` for search?
3. `switchMap` vs `mergeMap` vs `concatMap` vs `exhaustMap`?
4. When should you use `AsyncPipe`?
5. Signals vs RxJS?
6. Why introduce a feature facade?
7. What belongs in ProductService vs ProductFacade?
8. How does Angular lazy loading help an enterprise app?
9. How do you distinguish loading from empty results?
10. How do you avoid subscription leaks?
11. Why use server pagination instead of slicing a complete list locally?
12. What happens when the route changes from `/products/1` to `/products/2` without destroying the component?
13. Should a ProductCard inject ProductService?
14. What state should be derived rather than stored?
15. When is a facade overengineering?

# Coding-exam extensions

After the main solution works, an interviewer may ask one of these live changes:

## Extension A — Category filter

Add a category dropdown and combine category + search + pagination without creating three independent subscriptions/API requests.

## Extension B — Sort

Add price/rating sorting and keep query state cohesive.

## Extension C — URL query parameters

Persist search and page in the URL so refresh/back/forward restores the view.

## Extension D — Product cache

If a user returns to a recently viewed product detail, avoid unnecessary duplicate calls. Explain your cache invalidation policy.

## Extension E — Shared loading component

Extract a genuinely business-agnostic loading component into `shared` and explain why it belongs there.

# Definition of done

The feature should compile and allow a user to:

1. navigate to `/products`;
2. see a paginated product list;
3. search without request races;
4. see loading/error/empty states;
5. move between pages;
6. click a product;
7. navigate to `/products/:id`;
8. see product detail;
9. navigate between product IDs correctly;
10. explain the responsibilities of every layer you introduced.

# Submission

Commit the complete challenge as one coherent milestone and send ChatGPT the commit SHA. The review will assess architecture, Angular/RxJS correctness, maintainability, and how well the implementation would hold up in a senior interview.
