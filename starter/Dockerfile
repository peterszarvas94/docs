ARG SITE=.
FROM node:24-bookworm-slim AS web
ARG SITE
WORKDIR /app
COPY . .
RUN npm ci
WORKDIR /app/${SITE}
ARG DOCS_SITE
RUN npm run build:embedded

FROM golang:1.26-alpine AS build
ARG SITE
WORKDIR /src
COPY ${SITE}/go.mod ${SITE}/*.go ./
COPY --from=web /app/${SITE}/dist/ ./webdist/
RUN CGO_ENABLED=0 go build -tags embedded -trimpath -o /docs .

FROM scratch
COPY --from=build /docs /docs
USER 65532:65532
EXPOSE 8080
ENTRYPOINT ["/docs"]
