# reporting/

Deliberately empty of Prisma models. Reporting in a system like this should
be built from:

- Postgres views / materialized views over the operational tables above
  (refreshed on a schedule, or on-demand for lighter reports), or
- A read replica / warehouse (e.g. periodic ETL into a star schema) once
  report volume or complexity outgrows views.

Adding "report" models directly into the OLTP schema (e.g. a
`MonthlyRevenueReport` table you manually populate) tends to rot — it drifts
from the real data, nobody remembers to keep it updated, and it duplicates
logic that a view or a proper BI layer does better. If you introduce
materialized views, you can still describe them here as `view` blocks
(Prisma supports `view` since 5.x with the `views` preview feature) so
`prisma db pull` keeps them in sync, but that's a deliberate later step,
not part of this base schema.
