# Backend rules

Use `api-and-interface-design` before adding endpoints.

- Layers: route (validation, auth) -> service (logic) -> data access.
- One error response shape across the API.
- Paginate every list. No N+1 queries. Index columns used in filters and joins.
- Schema changes go through reversible migrations, after user approval.
- Tests cover success, validation failure, unauthenticated and wrong-user cases.
- Log with a request id and no personal data.
