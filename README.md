<img src="starter/public/docs.svg" width="80" alt="">

# Docs

A starter for Astro Starlight sites. Write guides in Markdown, add working examples in MDX, and serve the result as static files or a single Go executable.

The [starter](starter/) documents a small reading time API. Its calculator runs the same HTML and JavaScript it shows, and the Go tab comes from the handler that answers the request.

## Start a project

Use Node.js 24 LTS, npm and Bash. For the live API and embedded builds, also install Go 1.26+ and Make.

From this checkout, choose a **new** directory:

```sh
npm run new -- ../my-docs
cd ../my-docs
make docs
```

Open port **4321** and choose **Examples**. Astro reloads content and styles and proxies `/api/` to Go on loopback port **4322**. Restart the command after changing Go code. Override `PORT` or `API_PORT` as needed. For access by hostname, set `DOCS_HOST` to the host name without a scheme or port.

The generator installs a packed copy of `@peterszarvas94/docs` and creates a standalone lockfile. Keep `vendor/*.tgz` and `package-lock.json` together in version control. `npm ci` then works without this checkout or a published preset.

## Make it yours

- Set `title`, `logo`, `favicon` and `sidebar` in `astro.config.mjs`. Replace `public/docs.svg` and the accent colors in `src/brand.css`.
- Edit `src/content/docs/index.md`. Add a `.md` file with a `title` under `guide/` to add a guide. Use `sidebar.order` in frontmatter to control the order.
- Add interactive pages under `examples/`. See the [preset guide](preset/README.md) for client-only, isolated and Go-backed examples.
- Set `DOCS_SITE` to the public origin at build time for canonical URLs and a sitemap. Without it, Astro skips the sitemap. The sample links and API assume a site at the origin root.

## Build

| Command | Result |
| --- | --- |
| `npm run check` | Check Astro and TypeScript in the generated site |
| `npm run build` | Static site with Pagefind in `dist/` |
| `npm run preview` | Serve the static build locally |
| `make docs-build` | Build `.bin/docs` with the site and API embedded |
| `make docs-preview` | Rebuild and serve that executable on `PREVIEW_PORT` (default **4323**) |

Pagefind indexes production builds. Use a preview to try search.

**Static hosting:** Serve `dist/` with directory indexes and `404.html` as the error page. The sample shows both source tabs without a submit button. Client-only examples can still run. To drop Go entirely, replace the sample and its `.go?raw` import, then remove the Go and container files.

**Go:** `make docs-build` stages the completed site in `webdist/`. The `embedded` build tag includes `all:webdist`, including `_astro/` and `pagefind/`. Copy just `.bin/docs` and run it with `-addr :8080`. `GET /healthz` returns `204`. For API development, `go run .` needs no generated files.

**Docker:** In a generated project:

```sh
docker build -t my-docs .
docker run --rm -p 8080:8080 my-docs
```

The final image contains only the executable and runs as an unprivileged user. Pass `--build-arg DOCS_SITE=https://docs.example.org` to generate a sitemap.

## Work on Docs

This repository uses npm workspaces. `preset/` owns the shared UI; `starter/` consumes it as a dependency. From the repository root:

```sh
npm ci
make docs
```

Run `npm run check -w starter`, `npm run build` and `make docs-preview` here. Outputs are under `starter/`. To build the workspace image:

```sh
docker build -f starter/Dockerfile --build-arg SITE=starter -t docs .
```

To try a preset update in an existing project, run `npm pack -w preset --pack-destination ../my-docs/vendor` here. In the project, run `npm install --save-exact ./vendor/<new-archive>.tgz` with the printed filename. Keep the starter dependency in sync with `preset/package.json` when changing the version.
