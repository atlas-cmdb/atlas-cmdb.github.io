---
title: Bulk edit and duplicates
description: Change many assets at once, undo it if needed, and merge assets that were entered twice.
keywords: mass update multiple select undo revert merge duplicate double
---

Both need the Editor or Manager role for the whole organisation.

## Change many assets

1. In a category, tick the assets and choose **Edit selected**. In a [view](/docs/views-and-exports/), you can also choose to edit all of its assets.
2. Under **New values**, pick the fields and their new values.
3. Choose **Preview** to see what changes.
4. Add a reason if you like, and confirm.

![A view with three servers ticked](docs-bulk "Tick the assets (1), then choose **Edit 3 selected** (2). This is a view; a category works the same way.")

You can change the state, critical data, owner, team, tags and most custom fields. Sensitive fields, files and fields with several values are left out. The limit is 200 ticked assets, or 1,000 through a view.

### Undo a bulk edit

Go to **All views → Recent bulk edits** and choose **Undo this bulk edit**. The last five are listed. Values that someone changed since then stay as they are.

## Merge duplicates

**Maintain → Duplicate review** lists assets that have the same name in one category, or the same serial number, MAC address or identifying field anywhere.

- Choose **Not a duplicate** to remove a pair from the list.
- Choose **Review merge** to combine them:
  1. Check which asset you keep, and switch if needed.
  2. Tick **Copy value** for values you want from the other one.
  3. Choose **Merge assets**.

Relations, files, notes, sources and calendar links move to the asset you keep, and the tags are combined.

> [!WARNING]
> A merge is final. You can't undo it or restore the merged asset.
