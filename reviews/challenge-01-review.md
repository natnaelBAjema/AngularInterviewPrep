# Challenge 01 Review — Product Data Access

Reviewed commit: `ae06cba0`

## Overall
Good first implementation. The feature is correctly kept inside `features/products`, `HttpClient` is isolated behind a service, the API is configurable through the environment, and the public methods return typed `Observable`s instead of subscribing inside the service.

## What you did well

- Created a product-domain model instead of using `any`.
- Created a typed list response containing `products`, `total`, `skip`, and `limit`.
- Kept HTTP communication in a product data-access service.
- Used Angular DI with `inject(HttpClient)`.
- Returned `Observable<Product>` / `Observable<ProductResponse>` from the service.
- Added the DummyJSON endpoint to environment configuration.
- Kept the implementation intentionally small and explainable.

## Changes I would request in a production code review

### 1. Product ID type
DummyJSON product IDs are numeric. Prefer:

```ts
id: number;
```

and:

```ts
getProductById(id: number): Observable<Product>
```

The model should describe the backend contract accurately.

### 2. Encapsulation
These are implementation details and should not be publicly mutable:

```ts
private readonly httpClient = inject(HttpClient);
private readonly baseUrl = `${environment.dummyEndpoint}/products`;
```

`readonly` communicates that the reference is not reassigned; `private` keeps consumers from depending on service internals.

### 3. Query parameters
Avoid manually concatenating user input into URLs:

```ts
const params = new HttpParams().set('q', query);
return this.httpClient.get<ProductResponse>(`${this.baseUrl}/search`, { params });
```

Do the same for `limit` and `skip`. It is easier to compose, safer for encoding, and more maintainable when parameters grow.

### 4. Naming
`Reviews` represents one review record, so singular naming is clearer:

```ts
export interface Review { ... }
reviews: Review[];
```

### 5. Model precision
Check every field against the actual API contract instead of approximating types. This matters in interviews because TypeScript adds value only when the declared contract is trustworthy.

### 6. Formatting
Use the project formatter consistently. Enterprise teams care about predictable formatting because it reduces noise in code review.

## Not a problem yet

The service does not contain loading state, global errors, cancellation, caching, or state management. That is correct for Challenge 01. Those concerns belong at other architectural layers and will be introduced in the larger feature challenge.

## Interview score

- Architecture placement: 8/10
- Angular DI: 8/10
- Observable usage: 9/10
- Type modeling: 7/10
- HTTP parameter construction: 6/10
- Overall: 8/10

## Refactor checkpoint

Before finishing Challenge 02, update Challenge 01 code to:

1. use numeric product IDs;
2. make dependencies/configuration `private readonly`;
3. use `HttpParams` for search/pagination;
4. rename `Reviews` to `Review`;
5. run the formatter.
