SHELL := /bin/bash

.PHONY: dev
dev:
	@set -e; \
	(cd backend && php artisan serve) & backend_pid=$$!; \
	(cd frontend && npm run dev) & frontend_pid=$$!; \
	cleanup() { \
		trap - EXIT INT TERM; \
		kill "$$backend_pid" "$$frontend_pid" 2>/dev/null || true; \
		wait "$$backend_pid" "$$frontend_pid" 2>/dev/null || true; \
	}; \
	trap cleanup EXIT; \
	trap 'exit 130' INT; \
	trap 'exit 143' TERM; \
	wait -n "$$backend_pid" "$$frontend_pid"
