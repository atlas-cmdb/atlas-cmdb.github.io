---
title: Data quality
description: Find what is missing or out of date, and ask owners to confirm their assets.
keywords: score findings completeness correctness compliance freshness rules attestation confirm verify stale identification matching reconcile
---

**Maintain → Data quality** gives each category and team four scores. A score is the share of active assets without a finding of that kind.

| Score | Looks at |
| --- | --- |
| **Completeness** | Critical data, an owner and required fields are filled in |
| **Correctness** | Values fit the fields of the category |
| **Compliance** | Relations, redundancy, classification, overdue confirmations and your own rules |
| **Freshness** | Someone confirmed the asset, or a source reported it, recently enough: 90 days unless the category says otherwise |

![The Data quality page with scores per category and per team](docs-quality "**Data quality** in the sidebar (1), **My attestations** (2) and **Custom rules** (3).")

## Work through the findings

**Active findings** lists what needs attention. Open the asset and fix the cause; the finding then goes away. If the situation is fine as it is, an Editor can choose **Dismiss** and write why. That hides it for the whole organisation.

## Your own rules

Managers can add up to 50 rules, for example "production servers must have an owner team".

1. Choose **Custom rules → New rule**.
2. Under **Which assets**, filter the assets the rule covers. Leave it empty for all.
3. Under **What they must meet**, set the condition.
4. Choose **Test** to see the result, then **Save rule**.

## Attestation

Some facts, such as who owns an asset, can only be confirmed by a person. Attestation asks the owner to do that periodically.

- **Switch it on:** a Manager sets **Days between attestations** in the category's **Settings → Checks**.
- **Confirm:** go to **Data quality → My attestations**, check each asset, and choose **Confirm data is current**. You see the assets that you or your team own. Viewers can do this too.

## Stale assets

If a network scan or another source reports your assets, Atlas can notice when one is no longer seen. In the category's **Settings → Checks → Discovery freshness**, set the number of days and what should happen: only flag it, set the state to *Inactive*, or set the lifecycle to *Retiring*.

Assets that no source ever reported are not affected.

## Match incoming data

**Asset identification**, on the same tab, decides when incoming data is about an asset you already have. Write one rule per line, the most reliable first. Leave it blank to use the parent's rules.

When a source reports something that matches several assets, Atlas doesn't guess. It appears in [duplicate review](/docs/bulk-edit-and-duplicates/) for you to decide.
