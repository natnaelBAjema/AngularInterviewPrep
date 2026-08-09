# 01 — Enterprise Angular Architecture

## Goal
Be able to explain how you would structure a large Angular application and why.

## Core idea: organize by business feature

Prefer feature-oriented organization over one global folder per technical type.

```text
src/app/
├── core/
├── shared/
├── features/
│   ├── products/
│   ├── users/
│   ├── carts/
│   └── auth/
├── app.config.ts
└── app.routes.ts
```

### Core
Application-wide infrastructure that generally has one responsibility across the app.

Examples:
- authentication
- route guards
- HTTP interceptors
- global error handling
- logging
- application configuration

### Shared
Reusable, business-agnostic UI and utilities.

Examples:
- loading spinner
- reusable button
- table component
- pipes
- directives
- generic utilities

A shared component should generally not know about a specific business feature.

### Features
Business capabilities. Each feature owns the code needed to implement that capability.

Example:

```text
features/products/
├── pages/
├── components/
├── data-access/
├── models/
└── products.routes.ts
```

## Common enterprise dependency flow

```text
Page / Container
      ↓
Presentational Component
      ↓
Facade / Feature State
      ↓
Data Access Service
      ↓
HttpClient
      ↓
Backend API
```

Not every feature needs every layer. Add abstraction when it provides a real benefit.

## Interview questions

### Q1
What is the difference between `core`, `shared`, and `features` in an enterprise Angular application?

### Your answer
_core layer consist application infrastructure that has one responsibility for the app and shared consist reusable utility functions that can be used across the whole application but features is only around the business capabilities    ._

### Improved interview answer
`core` contains application-wide infrastructure such as authentication, interceptors, guards, logging, and configuration. `shared` contains reusable, business-agnostic UI components, directives, pipes, and utilities. `features` contains business capabilities and keeps their pages, components, routes, models, and data-access logic together. Feature-based organization reduces coupling and makes a large application easier for multiple teams to maintain.

---

### Q2
Why would you prefer feature-based organization over folders such as `components`, `services`, and `models` for the entire application?

### Your answer
_Write your answer here._

### Key points
- business-related code stays together
- easier ownership by teams
- easier lazy loading
- less navigation across unrelated folders
- clearer feature boundaries
- better scalability as the codebase grows

---

### Q3
Should every feature have a facade layer?

### Your answer
_Write your answer here._

### Strong senior-level answer
No. A facade is useful when it hides meaningful orchestration or state-management complexity, but adding one for a trivial feature can become unnecessary abstraction. I prefer the simplest architecture that still preserves clear boundaries and can evolve as complexity increases.

## Senior follow-up scenarios

1. Two unrelated features need the same reusable date picker. Where should it live?
2. A product-specific price formatter is used only in the products feature. Should it be in `shared`?
3. Authentication tokens must be attached to every API request. Where should that behavior live?
4. A feature becomes large enough for several teams to work on it. How would you prevent accidental cross-feature coupling?
5. When would you introduce a facade or state-management layer between components and data-access services?

## Practice connection

Our DummyJSON project will eventually contain:

```text
features/
├── products/
├── users/
├── carts/
├── posts/
└── auth/
```

We will create folders only when a requirement needs them rather than generating empty architecture up front.
