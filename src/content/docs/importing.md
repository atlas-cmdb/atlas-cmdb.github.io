---
title: Importing a spreadsheet
description: Bring in or update up to 5,000 assets at once from Excel or CSV.
keywords: import upload excel xlsx csv template columns errors migrate
---

You need the Editor or Manager role for the whole organisation.

## Import a file

1. In the sidebar, choose **Import assets** next to *Categories*.
2. Optionally pick a category and choose **Download template**. The template has a column for every field.
3. Fill in the file, upload it and choose **Check file**.
4. Look through the preview. It shows what will be added and updated, and any errors.
5. Choose **Import assets**. The button shows how many.

![The Import assets page with a template to download and a place to upload a file](docs-import "**Import assets** in the sidebar (1), **Download template** (2) and **Check file** (3).")

> [!NOTE]
> An import is all or nothing. While one row has an error, nothing is imported. Correct the file and check it again.

## What the file needs

| | |
| --- | --- |
| File type | `.xlsx` or `.csv` (separated by comma, semicolon or tab) |
| Size | At most 20 MB and 5,000 rows |
| Required | `name`, and a category unless the template was made for one |
| Owner | The e-mail address of a member |
| Tags | Tags that already exist |

A category that doesn't exist yet is created. An empty cell in a critical data column keeps the value Atlas already has.

## How rows match existing assets

So that you can import the same file again without creating duplicates, Atlas looks for a match in this order:

1. The Atlas ID, which every export contains.
2. The serial number.
3. The MAC address.
4. The name, if exactly one asset in the category has it.

If the category has its own [identification rules](/docs/data-quality/#match-incoming-data), those replace steps 2 to 4.

## Update many assets with a spreadsheet

1. Open a [view](/docs/views-and-exports/) and choose **Download Excel**.
2. Change the values, and leave the Atlas ID column as it is.
3. Import the file.
