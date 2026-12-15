---
title: Estimate API
description: Request fields, response format and limits for POST /api/estimate.
---

`POST /api/estimate` counts words in plain text. It doesn't store the passage.

## Request

Send a nonempty `text` field as `application/x-www-form-urlencoded`.

```http
POST /api/estimate HTTP/1.1
Content-Type: application/x-www-form-urlencoded

text=A+short+walk+along+the+river.
```

## Response

```json
{ "words": 6, "seconds": 2 }
```

| Field | Meaning |
| --- | --- |
| `words` | Number of runs of non-whitespace characters |
| `seconds` | Reading time at 200 words per minute, rounded up |

## Limits

The encoded request body can be up to 64 KiB. Larger requests return `413`. A missing, blank or malformed field returns `400`.
