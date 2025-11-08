# Node.js Web Server with Sentry Error Monitoring

A Node.js web server demonstrating HTTP server functionality with Sentry error monitoring integration. This project serves as a testing environment and reference implementation for Sentry Spotlight with MCP (Model Context Protocol) server integration.

## Overview

This application demonstrates basic web server functionality with integrated error monitoring and debugging capabilities. It leverages Sentry's error tracking platform combined with Spotlight's debugging interface to provide visibility into application behavior and performance during development and testing.

## Key Features

- **HTTP Server**: Built with Node.js native `http` module
- **Error Monitoring**: Sentry integration for error tracking and analytics
- **Development Tooling**: Spotlight integration for debugging and monitoring
- **MCP Server Integration**: Model Context Protocol support for AI-powered debugging workflows
- **Graceful Shutdown**: Proper handling of SIGTERM/SIGINT signals
- **Minimal Dependencies**: Only @sentry/node for error monitoring

## Prerequisites

- **Node.js**: Version 14.0 or higher
- **npm**: Latest stable version
- **Claude Code**: For MCP server functionality (optional but recommended)

## Installation and Setup

### 1. Dependency Installation

```bash
npm install
```

### 2. MCP Server Configuration (Optional but Recommended)

For enhanced debugging capabilities, configure the Sentry Spotlight MCP server:

```bash
claude mcp add sentry-spotlight -- npx -y @spotlightjs/spotlight@latest mcp
```

## Deployment

### Development Environment

**Requirement**: Sentry Spotlight must operate on port 8969 for MCP server
connectivity.

1. **Initialize Spotlight Server** (required for MCP integration):

   ```bash
   make spotlight
   ```

2. **Launch Development Server** with automatic reloading:
   ```bash
   npm run dev
   # or alternatively:
   make dev
   ```

**Expected Service Endpoints**:

- **Application Server**: `http://localhost:3000`
- **Spotlight Interface**: `http://localhost:8969` (required for MCP
  connectivity)

### Production Deployment

```bash
npm start
# or alternatively:
make start
```

**Production Considerations**:

- Server operates on port 3000 by default
- MCP integration requires separate Spotlight instance:
  ```bash
  make spotlight
  ```
- `SENTRY_DSN` is optional - only needed if sending errors to a real Sentry instance

## API Endpoints

| Method | Endpoint | Description                                  |
| ------ | -------- | -------------------------------------------- |
| GET    | `/`      | Welcome endpoint with server status          |
| GET    | `/about` | Application information and metadata         |
| GET    | `/throw` | Error testing endpoint for Sentry validation |
| All    | `/*`     | 404 response for undefined routes            |

## Configuration

### Environment Variables

| Variable   | Description                                               | Required |
| ---------- | --------------------------------------------------------- | -------- |
| `NODE_ENV` | Application environment mode (`production`/`development`) | Optional |
| `PORT`     | Server port number (default: 3000)                       | Optional |
| `SENTRY_DSN` | Sentry DSN for error tracking (optional)                 | Optional |

**Note**: `SENTRY_DSN` is not required for this project. Sentry Spotlight works perfectly without a DSN for local development and testing. A DSN would only be needed for production error tracking to a real Sentry instance.

### Sentry Integration Features

- **Multi-Level Logging**: Console integration with log, warn, and error levels
- **Development Debugging**: Spotlight enabled for enhanced development
  visibility
- **Comprehensive Sampling**: Full error and trace sampling in development
  environments
- **Production Optimization**: Configurable sampling rates for production
  deployments

## MCP Server Capabilities

The Sentry Spotlight MCP server provides advanced debugging functionality:

- **Real-Time Error Monitoring**: Continuous monitoring and searchable error database
- **Application Log Analysis**: Detailed behavioral analysis through comprehensive log tracing
- **Performance Profiling**: Identification of performance bottlenecks and optimization opportunities
- **AI-Integrated Debugging**: Seamless workflow integration with Claude Code for intelligent debugging

## Architecture

### Technical Specifications

- **Runtime Environment**: Node.js vanilla HTTP module
- **Error Handling**: Centralized exception management with Sentry integration
- **Process Management**: Graceful shutdown handling for SIGTERM/SIGINT signals
- **Code Organization**: Single-file architecture (`server.js`) for simplified
  maintenance
- **Dependency Footprint**: Minimal dependencies with only @sentry/node for production

### Error Testing

Validate Sentry integration by accessing:

```
http://localhost:3000/throw
```

This endpoint triggers a controlled exception for testing error capture and
reporting mechanisms.

## Build and Deployment Commands

| Command               | Description                                  |
| --------------------- | -------------------------------------------- |
| `make help`           | Display available Make targets               |
| `make dev`            | Launch development server with hot reloading |
| `make start`          | Initiate production server                   |
| `make install`        | Install project dependencies                 |
| `make spotlight`      | Start Sentry Spotlight on port 8969          |
| `make stop-spotlight` | Terminate Sentry Spotlight process           |

## MCP Integration Requirements

### Critical Dependencies

- **Port Configuration**: Spotlight must operate exclusively on port 8969
- **Concurrent Execution**: Both application and Spotlight servers must run
  simultaneously
- **Connection Architecture**: MCP server establishes connection with Spotlight,
  not directly with the application

### Troubleshooting Guide

**Connection Issues**:

1. Verify Spotlight accessibility at `http://localhost:8969`
2. Confirm MCP server installation: `claude mcp list`
3. Ensure concurrent server operation before utilizing MCP debugging features

## License

This project is licensed under the MIT License - see the LICENSE file for
details.
