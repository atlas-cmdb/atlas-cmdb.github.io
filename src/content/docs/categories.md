---
title: Categories and fields
description: Decide what you track, and which details each kind of asset has.
keywords: custom fields field types schema nesting parent inherited template sensitive password
---

A category describes a kind of asset. Its fields appear on every asset in it, and in every category below it.

## Create a category

1. Choose **Add category** in the sidebar.
2. Enter a name. Names are unique in the whole organisation.
3. Choose the parent under **Part of**, or *None* for the top level.
4. Choose **Add Category**.

![The Add Category window with name, description, state and Part of](docs-new-category "The window for a new category.")

To rearrange the tree, drag a category. Drop it on the middle of another one to put it inside, or on the edge to place it before or after.

## Add fields

Open the category, choose **⋮ → Settings**, and go to the **Fields** tab. Click a field to change or delete it, and use the arrows to reorder.

![Category settings with the Fields tab open and a list of fields](docs-fields "The **Fields** tab (1) with **Add field** (2).")

| For | Field types |
| --- | --- |
| Text | Text, Textarea, Email, Telephone, URL, Password |
| Numbers and choices | Number, Checkbox, Select, Multi-Select |
| Dates and times | Date, Date & Time, Date & Time Range, Time |
| Files | File, Photo, Video |

Extensions can add their own types. Depending on the type you can require a value, set a default, and limit the length or range.

### Inherited fields

Fields of a parent category apply to the categories below it. Change them in the parent; the child shows them but can't edit them.

### Sensitive fields

Mark a field **Sensitive** to show its value only to people who can edit the asset. Everyone else sees `••••`. Password fields are always sensitive. Read [what this covers](/docs/roles-and-access/#sensitive-fields).

## The other settings tabs

- **General:** the name, description, and whether the category [holds services](/docs/services/).
- **Checks:** how incoming data is [matched to existing assets](/docs/data-quality/#match-incoming-data), when an asset counts as stale, and how often owners [confirm their assets](/docs/data-quality/#attestation).
- **Access:** give a member or team the Editor or Manager role on this category. Only organisation Managers can do this.

## Remove a category

In the settings, choose **⋮ → Request removal**. The request covers the categories below it too. A Manager then restores the category or deletes it for good.

> [!WARNING]
> Move the assets you want to keep to another category first. Permanently deleting a category also deletes the assets in it.
