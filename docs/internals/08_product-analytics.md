# Product analytics

This fork's built-in managed policy denies telemetry on every server. Managed settings, a
development policy file, and environment variables cannot enable product analytics. Keep the
policy check in [AnalyticsService](../../apps/server/src/telemetry/AnalyticsService.ts) before
reading exporter settings or opening the installation ID file. Callers, including agent feedback,
receive `false` when a report is declined and can keep their local state.

The [web runtime](../../apps/web/src/lib/runtime.ts) also runs in a standalone hosted browser
before it has a server policy. It does not construct a relay trace exporter. Desktop and browser
connections leave analytics account and device identifiers out of WebSocket URLs.
