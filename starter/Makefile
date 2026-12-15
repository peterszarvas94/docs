SHELL := /bin/bash
PORT ?= 4321
API_PORT ?= 4322
PREVIEW_PORT ?= 4323

.PHONY: docs docs-build docs-preview
docs:
	go build -o .bin/api .
	@set -e; \
	.bin/api -addr 127.0.0.1:$(API_PORT) & api=$$!; \
	trap 'kill $$api 2>/dev/null || true' EXIT; \
	API_PORT=$(API_PORT) npm run dev -- --ignore-lock --port $(PORT)

docs-build:
	npm run build:embedded
	rm -rf webdist
	cp -R dist webdist
	CGO_ENABLED=0 go build -tags embedded -trimpath -o .bin/docs .

docs-preview: docs-build
	.bin/docs -addr :$(PREVIEW_PORT)
