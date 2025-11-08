# CLAUDE.md

This file provides comprehensive guidance to Claude Code (claude.ai/code) when
working with code in this repository.

## Project Overview

This is a Node.js web server that demonstrates HTTP server functionality with
Sentry error monitoring integration. The server employs a simple architecture with centralized
error handling capabilities. The primary objective of this project is to serve
as a reference implementation for testing Sentry Spotlight with MCP (Model
Context Protocol) server integration.

## Development Workflow

### Core Commands

- `make dev` or `npm run dev` - Start development server with nodemon for automatic reloading
- `make start` or `npm start` - Start production server
- `make help` - Show available make commands
- `make spotlight` - Start Sentry Spotlight server on port 8969 (required for MCP integration)
- `make stop-spotlight` - Stop Sentry Spotlight server

### Dependency Management

- `npm install` - Install dependencies (requires @sentry/node and nodemon)
- `claude mcp add sentry-spotlight -- npx -y @spotlightjs/spotlight@latest mcp`
  - Add Sentry Spotlight MCP server for enhanced debugging capabilities

## Architecture

### Design Patterns

**Single-file architecture**: The entire application is contained in `server.js` with no additional modules or routing system.

**Key components**:
- HTTP server using Node.js built-in `http` module
- Sentry integration for error tracking and monitoring
- Basic route handling with conditional logic
- Graceful shutdown handling for SIGTERM/SIGINT

**Routes**:
- `/` - Welcome page with "Hello World" message
- `/about` - Simple about page
- `/throw` - Intentional error endpoint for testing Sentry integration
- All other paths return 404

**Error handling**:
- Try-catch blocks around request handling
- Sentry integration for capturing exceptions
- Graceful error responses to clients

## Sentry Configuration

The server includes Sentry error monitoring with:

- Console logging integration (log, warn, error levels)
- Spotlight enabled for development debugging
- Full error and trace sampling in development
- DSN configuration is optional for this project (works without it)

### MCP Server Setup
To enable enhanced debugging capabilities with Sentry Spotlight, you must add the MCP server:
```bash
claude mcp add sentry-spotlight -- npx -y @spotlightjs/spotlight@latest mcp
```

This MCP server provides:
- Real-time error search and monitoring
- Application log tracing and analysis
- Performance trace investigation
- Direct integration with Claude Code for debugging workflows

## Development Notes

- Server runs on port 3000 by default (configurable via PORT environment variable)
- Minimal dependencies: only @sentry/node for production, nodemon for development
- Error handling is centralized in the main request handler
- Sentry DSN is optional - Spotlight works without it for local development and testing
- Production-ready with environment-based configuration (NODE_ENV, SENTRY_DSN, PORT)
