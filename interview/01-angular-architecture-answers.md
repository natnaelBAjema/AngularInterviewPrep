# 01 — Enterprise Angular Architecture Answer Key

Use this after attempting the questions yourself. The goal is not to memorize word-for-word; understand the reasoning and be able to explain it naturally.

## Q1 — Core vs shared vs features

`core` contains application-wide infrastructure such as authentication, guards, interceptors, configuration, logging, and global error handling. `shared` contains reusable and business-agnostic UI components, directives, pipes, and utilities. `features` contains business capabilities such as products, users, payments, or accounts, including their pages, feature components, routes, models, and data-access code.

The main goal is separation of responsibility: infrastructure stays centralized, reusable generic code stays reusable, and business code stays close to the business capability it belongs to.

## Q2 — Why feature-based organization?

In a small application, global `components`, `services`, and `models` folders can work, but they become difficult to navigate as the application grows. A single business change may require touching files scattered across several technical folders.

Feature-based organization keeps code that changes together close together. It creates clearer ownership boundaries, makes lazy loading easier, reduces accidental coupling between unrelated areas, and makes it easier for multiple teams to work independently. It also lets a feature evolve internally without forcing the whole application to understand its implementation details.

A strong senior answer should also mention that folder structure alone does not enforce architecture. Teams should still define dependency rules so features do not freely import private implementation details from other features.

## Q3 — Should every feature have a facade?

No. A facade is useful when it hides meaningful complexity: multiple API calls, state management, orchestration, derived state, caching, or interaction with NgRx/Signal Store. For a simple page that makes one straightforward API call, adding a facade may only create another pass-through class.

I prefer progressive architecture: start with the simplest design that keeps responsibilities clear, then introduce a facade when it becomes a meaningful boundary rather than ceremony.

# Senior follow-up scenarios

## 1. Two unrelated features need the same reusable date picker. Where should it live?

If the date picker is truly business-agnostic and can be reused without knowing anything about either feature, it belongs under `shared`, for example `shared/components/date-picker`.

If both features happen to use a component that still contains business-specific behavior, I would not move it to shared merely to remove duplication. I would first extract only the generic reusable part.

## 2. A product-specific price formatter is used only in products. Should it be shared?

No. It should remain inside the products feature because reuse is not the only reason for abstraction. Putting feature-specific behavior into `shared` weakens the business boundary and encourages unrelated features to depend on product rules.

If a generic currency formatter is later needed across the application, that generic formatter can move to `shared`, while product-specific pricing rules remain in the product domain.

## 3. Authentication tokens must be attached to every API request. Where should it live?

Usually in an HTTP interceptor under application infrastructure such as `core/interceptors`. Attaching the token is a cross-cutting concern and should not be duplicated in every feature service.

The interceptor should obtain the token through an authentication/session abstraction rather than making every data-access service know about authentication.

## 4. Several teams now work inside one large feature. How do you prevent cross-feature coupling?

I would create explicit public boundaries and avoid deep imports into another feature's internal folders. Each feature should expose only what consumers need through a small public API. I would also use lint rules, path aliases, code ownership, and review conventions to prevent invalid dependency directions.

If the feature itself becomes too large, I would identify subdomains and split it into smaller cohesive feature areas rather than allowing one massive feature folder to become another monolith.

## 5. When do you introduce a facade or state-management layer?

I introduce one when components start coordinating multiple data sources, when several components need the same feature state, when state has non-trivial transitions, when we need caching/derived state, or when the UI is becoming tightly coupled to API/service details.

The facade gives the UI a smaller feature-oriented API such as `products()`, `loading()`, `search()`, `nextPage()`, rather than exposing HTTP and state mechanics directly.

# Challenge 01 theory answers

## Why should an Angular service return an Observable rather than subscribe internally?

Returning the `Observable` preserves composition and ownership. The consumer can decide how to combine, transform, cancel, retry, display, or bind the stream. If the service subscribes internally, it hides the async lifecycle and often forces the service to mutate state or expose callbacks.

In Angular, this also lets templates use `AsyncPipe` and allows higher-level services/facades to compose operations with RxJS operators.

## Why type HTTP responses?

Typed responses provide compile-time checking, IDE support, refactoring safety, and an explicit contract between the frontend and backend. They reduce accidental property-name mistakes and make transformation logic easier to understand.

TypeScript types do not validate runtime payloads by themselves, so for untrusted or unstable APIs runtime validation may still be appropriate.

## Constructor DI vs `inject()`

Both use Angular's dependency-injection system. Constructor injection declares dependencies through constructor parameters and is familiar and explicit. `inject()` retrieves dependencies from the active Angular injection context and is useful with modern functional Angular APIs such as functional guards/interceptors and can reduce constructor boilerplate.

For normal services/components, either can be valid. Consistency within the codebase matters more than treating one as universally superior.

## What does `providedIn: 'root'` mean?

Angular registers the service with the root environment injector and can tree-shake it when unused. In the normal application hierarchy, consumers resolve the same root service instance unless a lower-level provider overrides it.

It is commonly described as an application singleton, but the precise concept is injector scope: providing the same token at a component/route/feature level can create another scoped instance.

## Where should ProductService live?

Inside the products feature, usually under `features/products/data-access`, because it represents product-specific backend communication. It should not go into `shared`, because it is business-specific, and it usually should not go into `core`, because it is not application-wide infrastructure.

# Challenge 01 coding follow-up answers

## Optional pagination parameters

Use an options object or optional parameters and construct `HttpParams` only for values that are present. For larger APIs, an object such as `ProductQuery` scales better than a long positional parameter list.

## Configurable API URL

Keep environment-specific configuration outside feature implementation. For larger applications, consider an Angular `InjectionToken` for API configuration so services depend on configuration abstraction rather than importing environment files directly.

## Centralized error handling

Use an HTTP interceptor for global concerns such as logging, correlation IDs, or standard error normalization. Feature-specific errors should still be handled where business context is known. Avoid one interceptor that swallows every error and returns generic fallback data.

## Cancel outdated searches

Model the search input as a stream and use `debounceTime`, `distinctUntilChanged`, and `switchMap`. `switchMap` unsubscribes from the previous inner request when a newer search value arrives, so outdated results do not win the race.

## Cache a product detail request

Possible options include feature state keyed by product ID or `shareReplay` with an explicit cache strategy. The important interview point is cache invalidation: decide when entries expire or are cleared after mutations rather than caching indefinitely by accident.

## Unit-test without the real API

Use Angular's HTTP testing utilities (`provideHttpClientTesting` / `HttpTestingController`) to assert the URL, method, query parameters, and typed response behavior without making a network request.
