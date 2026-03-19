import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn:
    process.env.SENTRY_DSN ??
    "https://546014a396a977c7e044b00bcada72d8@o4509446862274560.ingest.us.sentry.io/4511072855392256",

  sendDefaultPii: true,
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  enableLogs: true,

  integrations: [Sentry.vercelAIIntegration()],
});
