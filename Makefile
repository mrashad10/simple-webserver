.PHONY: dev start stop spotlight kill-spotlight help

# Default target
help:
	@echo "Available commands:"
	@echo "  make dev           - Start the development server"
	@echo "  make start         - Start the server"
	@echo "  make spotlight     - Start development with Spotlight on port 8969"
	@echo "  make kill-spotlight- Kill any running Spotlight instances on port 8969"
	@echo "  make help          - Show this help message"

# Start development server
dev:
	@echo "Starting development server..."
	npm run dev

# Start the server
start:
	@echo "Starting server..."
	npm start

# Start development server with Spotlight
spotlight:
	@echo "Starting development server with Spotlight..."
	spotlight --port 8969 run make dev

# Kill any running Spotlight instances on port 8969
kill-spotlight:
	@echo "Looking for processes listening on port 8969..."
	@netstat -tlnp 2>/dev/null | grep ":8969 " | awk '{print $$7}' | cut -d'/' -f1 | while read pid; do \
		if [ -n "$$pid" ] && [ "$$pid" != "-" ]; then \
			echo "Killing process PID: $$pid listening on port 8969"; \
			kill -9 $$pid; \
		fi; \
	done || echo "No processes found listening on port 8969."
