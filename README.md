# Docs

A starter and shared theme for documentation sites built with Astro Starlight.

The goal is to start a new site with a logo, a few settings and a Markdown guide. Write MDX when a page needs a working example or an interactive reference. Deploy the static output on its own, or embed it in a Go server alongside the demo endpoints.

## Design

- **Starter:** the files a project owns after setup, including its content, branding, build commands and optional Go server.
- **Preset:** a versioned Starlight plugin for shared styling, navigation and live examples. Sites pick up improvements through dependency updates.
- **Starlight:** Markdown and MDX, search, syntax highlighting, theme selection and responsive navigation.

A live example should run the same source it shows. When a demo calls a server, its documentation can show the relevant handler alongside the client code.

## Status

Initial development. The first milestone is a working starter with a searchable guide, an interactive example and a single-binary Go deployment.
