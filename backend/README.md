# GreenMap backend

## API response format

Every successful response has the same shape:

```json
{
  "data": {},
  "pagination": null
}
```

For lists, `data` is the list (or a GeoJSON `FeatureCollection`) and `pagination` is `{ "page": 0, "size": 10, "total": 505 }`.

This is done by one global interceptor, `AppPaginationInterceptor` (`src/utils/pagination`), registered in `src/main.ts`. **Services and controllers do not wrap their results themselves.** A method such as `findById` returns the plain object or DTO, and the interceptor turns it into `{ data, pagination: null }`.

### Adding an endpoint

| Endpoint kind | What the method returns | Swagger decorator |
|---|---|---|
| Single object or action | the object or DTO | `@ApiAppResponse(Dto)` |
| List | `AppResponse` built with the page data and `AppPaginationMapper.toPagination(query, total)` | `@ApiAppResponse(Dto, { isArray: true, paginated: true })` |

Lists take `AppPaginationQueryDto` (directly or by extending it), which validates `page` and `size`, and load one page with `findAndCount` or a count query, in a stable order.

### Exceptions

- Paths listed in `APP_PAGINATION_EXCLUDED_PATHS` (`.env`, comma separated) are not wrapped; today that is `/health`.
- `GET /api/v1/buildings` and `GET /api/v1/context-objects` accept `load_all=true`. PostGIS then builds the whole `{ data, pagination: null }` response in one query, and the service returns it as a `StreamableFile`, which the interceptor does not wrap. `page` and `size` are ignored, and the browser caches the response for `LOAD_ALL_CACHE_SECONDS` (`.env`). A field added to one of these DTOs must also be added to its `select-all-*.query.ts`.
- Error responses keep the standard NestJS format.

### Order of global interceptors

`ClassSerializerInterceptor` must stay **before** `AppPaginationInterceptor` in `main.ts`. It applies the external snake_case names and has to receive the already wrapped response; in the other order it would turn a list response into a plain object, and the interceptor would wrap it a second time.

## Naming

External names (query parameters, request and response fields) use snake_case; code uses camelCase. The translation is done with `@Expose({ name })` on DTOs and entities.
