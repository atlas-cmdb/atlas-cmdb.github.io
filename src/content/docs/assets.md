---
title: Assets
description: Add assets, keep their details up to date, and look back at what changed.
keywords: create add edit state status critical data criticality owner lifecycle notes files history activity delete remove restore recover server
---

## Add an asset

1. Open the category and choose **Add Asset**.
2. Enter a name and fill in the fields of the category.
3. Save, then add the critical data and tags on the asset's page.

To move an asset, drag it onto another category in the sidebar.

## The asset page

![The page of the server db-01 on the Details tab](docs-asset "The page of an asset: tabs (1), state (2), menu (3) and critical data (4).")

| Tab | What it holds |
| --- | --- |
| **Details** | General information, critical data, tags, the category's fields and the sources that report this asset |
| **Notes** | A log: log entries, maintenance, incidents and observations |
| **Relations** | [Related assets, the diagram and impact](/docs/relations-and-impact/) |
| **Activity** | Every change, with the value before and after, and scheduled work |

Extensions can add tabs of their own. Files belong to a field of type File, Photo or Video, so add such a field to the category first.

## State

Set the state with the badge at the top right: **Active**, **Degraded**, **Maintenance**, **Inactive** or **Deprecated**. A state can pass on to assets that depend on this one; [relations](/docs/relations-and-impact/) explains when.

## Critical data

Critical data has the same fields for every asset, so you can compare and filter across categories.

| Field | Values |
| --- | --- |
| Criticality | Low, Medium, High, Critical |
| Data classification | Public, Internal, Confidential, Secret |
| Environment | Production, Acceptance, Test, Development |
| Lifecycle | Planned, Ordered, In stock, In use, Retiring, Retired, Disposed |
| Owner | A member of the organisation |
| Owner team | One of your [teams](/docs/teams/) |

> [!NOTE]
> *Unknown* counts as a risk, not as "nothing to worry about". Once an asset is Retired or Disposed, unknown values no longer count.

## Tags

Tags group assets across categories. A Manager creates them in **Settings → Details → Tags**; Editors tick them on an asset. An asset can have up to 50.

## Look back

**Activity** shows who changed what, and the source: a person, an import, the API or an extension. The history is for reading. To undo a mistake, change the value back; only a [bulk edit](/docs/bulk-edit-and-duplicates/) can be undone in one step.

![The Activity tab with an overview and the change history](docs-activity "Choose **Details** next to a change to see the values before and after.")

## Remove an asset

Removing takes two steps, so nothing disappears by accident.

1. An Editor chooses **⋮ → Request removal**. The asset is hidden from the inventory.
2. A Manager opens **Settings → Details → Review deleted items** and chooses **Recover item** or **Delete item**.

![The menu of an asset with Request removal](docs-asset-menu "**Request removal** (2) is in the menu (1) at the top right.")

A recovered asset comes back as *Inactive*. Deleting is permanent.
