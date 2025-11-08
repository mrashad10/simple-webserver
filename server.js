const http = require("http");
const Sentry = require("@sentry/node");

// Initialize Sentry
// Replace the DSN with your actual Sentry DSN from https://sentry.io
Sentry.init({
  dsn: process.env.SENTRY_DSN || undefined, // Add your Sentry DSN here or set SENTRY_DSN environment variable
  environment: process.env.NODE_ENV || "development",
  sampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0, // Capture all errors in dev, 10% in production
  tracesSampleRate: process.env.NODE_ENV === "production" ? 0.1 : 1.0,
  spotlight: process.env.NODE_ENV !== "production", // Enable Spotlight in development
  enableLogs: true,
  integrations: [
    Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] }),
  ],
});

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  try {
    res.writeHead(200, { "Content-Type": "text/html" });

    if (req.url === "/") {
      res.end(
        "<h1>Hello World!</h1><p>Welcome to the simple Node.js web server</p>"
      );
    } else if (req.url === "/about") {
      res.end("<h1>About</h1><p>This is a simple Node.js web server</p>");
    } else if (req.url === "/throw") {
      throw new Error("Welcome to the desert of reality");
    } else {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>404 - Page Not Found</h1>");
    }
  } catch (error) {
    // Capture the error in Sentry
    Sentry.captureException(error);

    // Send error response to client
    res.end("<h1>500 - Internal Server Error</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Graceful shutdown to flush Sentry events
process.on("SIGTERM", async () => {
  console.log("SIGTERM received, closing server...");
  await Sentry.close(2000);
  process.exit(0);
});

process.on("SIGINT", async () => {
  console.log("SIGINT received, closing server...");
  await Sentry.close(2000);
  process.exit(0);
});
