---
title: What Atlas is
description: One inventory of everything you run, with how it all depends on each other.
keywords: cmdb configuration management database overview about concepts what is
---

Atlas is a CMDB: a configuration management database. It records the servers, switches, applications, databases and contracts your organisation relies on, and the relations between them. That lets you answer three questions quickly: what do we have, who owns it, and what breaks if it goes down?

## The building blocks

| Term | What it is |
| --- | --- |
| **Organisation** | A separate space with its own inventory, members and settings. You can belong to several. |
| **Category** | A kind of asset, such as *Server* or *Database*. It decides which fields its assets have. Categories can sit inside other categories. |
| **Asset** | One thing you track: a server, an application, a contract. |
| **Relation** | A link between two assets, such as *Depends on* or *Hosted on*. |
| **Service** | An asset that people notice when it fails, such as e-mail or the website. |
| **View** | A saved search with its own filter and columns. |

The [glossary](/docs/glossary/) has the full list.

## What you can do with it

- [Import your spreadsheets](/docs/importing/) and shape [categories](/docs/categories/) to fit your organisation.
- [See the impact](/docs/relations-and-impact/) of an outage or maintenance before it happens.
- [Follow your services](/docs/services/) and report their availability per month.
- [Record changes](/docs/changes/) and plan work in the [calendar](/docs/calendar/).
- [Keep the data correct](/docs/data-quality/) with rules and periodic confirmation.
- Connect other systems with [extensions](/docs/extensions/), the [REST API](/docs/rest-api/) and [AI assistants](/docs/ai-assistants/).

## Where to start

- **You use Atlas:** follow the [quick start](/docs/quick-start/).
- **You manage an organisation:** read [roles and permissions](/docs/roles-and-access/).
- **You run the server:** go to [installation](/docs/installation/).
