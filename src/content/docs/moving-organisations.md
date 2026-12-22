---
title: Export and move an organisation
description: Export an organisation to Excel, or copy it from another Atlas.
keywords: export workbook excel copy migrate transfer import from another atlas sync organization
---

Both are in **Settings → Details**, for Managers.

## The Excel workbook

**Export to Excel** gives you one file with the whole organisation: categories, assets, relations and more. You can edit it and import it again.

- A row with a known ID updates that item.
- A row without an ID adds a new one.
- Nothing is ever deleted.
- One error stops the whole import.

The file can be up to 20 MB. Files attached to assets and personal events aren't in it.

> [!NOTE]
> The workbook is useful for working on your data, but it isn't a full backup. The person who runs your Atlas should [back up the server](/docs/installation/#backup).

## Copy from another Atlas

1. In the *source* Atlas, a Manager creates an API token with **Export** access. See [tokens](/docs/rest-api/#create-a-token).
2. In the *target* Atlas, enable the same extensions first.
3. Open **Import from another Atlas**. Enter the address, the organisation ID and the token.
4. Choose **Preview**. It shows the counts and what can't be copied, and changes nothing.
5. Choose **Import**. It runs in the background, so you can close the page.

Run it again to update what was copied before. The import never deletes anything in the target.

People are matched by e-mail address. Only people who already have an account in the target are added, so ask them to sign in once first.
