# Challenge 01 — Typed Product Data Access Service

## Interview scenario
You are building the Products feature of an enterprise Angular application. The backend is DummyJSON.

Your first task is to build a clean, typed data-access layer. Do not build the UI yet.

## Requirements

Create the minimum structure needed under `src/app/features/products/`.

Implement:

1. A `Product` TypeScript model/interface.
2. A typed response model for the product-list endpoint.
3. A `ProductService` using Angular `HttpClient`.
4. Methods for:
   - retrieving all products
   - retrieving one product by ID
   - searching products
   - retrieving paginated products using `limit` and `skip`
5. Every public API method must return a typed `Observable`.
6. Do not call `subscribe()` inside the service.
7. Keep the base URL in one place inside the service for now.
8. Configure Angular so `HttpClient` can be injected.

## Constraints

Do not add:
- NgRx
- facade layer
- global error interceptor
- loading state
- UI components

Those come in later challenges.

The purpose of this challenge is to keep the first implementation small enough that you can explain every decision in an interview.

## Before coding — answer these verbally

1. Why should an Angular service return an `Observable` rather than subscribing internally?
2. Why should HTTP responses be typed?
3. What is the difference between dependency injection through a constructor and Angular's `inject()` function?
4. What does `providedIn: 'root'` mean?
5. Would `ProductService` belong in `core`, `shared`, or the `products` feature? Why?

## Coding-exam follow-ups

Be ready for the interviewer to ask you to change your implementation to:

- support optional pagination parameters
- make the API URL configurable
- add centralized error handling
- cancel an outdated search request
- cache a product detail request
- unit-test the service without calling the real API

## Definition of done

Your solution should compile and the service should be ready for a component to consume without modification.

When complete, commit and push your code. Then tell ChatGPT which branch/commit to review.
