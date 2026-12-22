---
title: Webhooks
description: Let Atlas tell another system when something changes.
keywords: webhook event callback signature hmac verify secret retry outgoing http post
---

A webhook sends an HTTPS request to your system when an asset, relation or planned window changes.

## Register one

You need the Manager role.

1. Go to **Settings → Details → Webhooks**.
2. Enter the address. It must be public and use HTTPS.
3. Enter a signing secret of at least 16 characters.
4. Pick the events, and narrow them down by category, criticality or environment if you like.
5. Choose **Register webhook**.

![The form to register a webhook, with the events to choose from](docs-webhooks "The form for a new webhook.")

## Check the signature

Each request has an `X-Atlas-Signature` header:

```
X-Atlas-Signature: t=1798012800,v1=5f8a…
```

`v1` is the HMAC-SHA256, in hexadecimal, of the time, a dot and the exact body, using your secret. In Node.js:

```
import { createHmac, timingSafeEqual } from 'node:crypto';

function isFromAtlas(header, body, secret) {
  const [, time, signature] = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(header) ?? [];
  if (!time || Math.abs(Date.now() / 1000 - Number(time)) > 300) return false;
  const expected = createHmac('sha256', secret).update(`${time}.${body}`).digest();
  return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}
```

Use the body exactly as it arrived, before parsing the JSON. The time check rejects old requests that someone sends again.

## Delivery

- Answer with a success status within 15 seconds. Do slow work afterwards. Redirects aren't followed.
- Atlas tries a failed delivery up to 10 times, waiting longer each time.
- After 24 hours of failures the webhook is switched off, and Atlas shows a warning. Fix the problem and choose **Turn on again**.
