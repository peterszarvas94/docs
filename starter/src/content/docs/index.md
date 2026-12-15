---
title: Getting started
description: Estimate reading time for an article using a single HTTP request.
---

Add a reading time to an article before you publish it. Send the article as plain text and get back a word count and an estimate in seconds.

## Send a passage

With the Go server running, open the browser console and post a `text` field to `/api/estimate`.

```js
const response = await fetch('/api/estimate', {
  method: 'POST',
  body: new URLSearchParams({ text: 'A short walk along the river.' }),
})

const { words, seconds } = await response.json()
```

## Show the result

For short passages, show the estimate in seconds. For longer articles, round up to the nearest minute.

```js
const label = seconds < 60
  ? `${seconds} sec read`
  : `${Math.ceil(seconds / 60)} min read`
```

The six words above take **2 seconds** at 200 words per minute.

See the [request limits](/reference/estimate/#limits) or open the [reading time calculator](/examples/reading-time/).
