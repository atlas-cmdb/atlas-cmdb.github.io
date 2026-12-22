---
title: Views and exports
description: Save a filter, share it, and send it as a file on a schedule.
keywords: filter report saved search excel csv download schedule email json share list query
---

## Create a view

1. Choose **New view** (the **+** next to *Views*).
2. Open **Filter, columns and sharing** and choose **Add condition**.
3. Tick the columns you want and choose how to sort.
4. Choose **Show results** to check the list.
5. Enter a name, choose who can see it, and choose **Save view**.

![The filter of a view with two conditions and a list of columns to tick](docs-view "A filter for important production assets, with the columns to show below it.")

A condition can look at an asset's own data, category, relations, tags, custom fields, quality findings, or whether it changed in the last days. Match **all conditions** or **any condition**. For combinations of both, use **Edit as JSON**.

Sensitive fields can't be used in a filter or shown as a column.

## Share it

| Visible to | Who can choose this |
| --- | --- |
| Only me | Everyone |
| Everyone in the organisation | Editors and Managers |
| A team | Managers, leads of that team, and Editors in it |

People only see the assets they have access to, so the same view can show fewer rows to someone else.

## Download

Use **Download Excel** or **Download CSV**, for up to 20,000 assets. With more, narrow the filter first.

![A saved view with its buttons above the list](docs-view-actions "A saved view: change the filter (1), download (2), send on a schedule (3) and edit all assets (4).")

## Send it on a schedule

1. Save the view, then open its scheduled exports.
2. Choose Excel or CSV, and how often: every day, Monday to Friday, every week or every month.
3. Set the time and time zone.
4. Choose who gets it and choose **Schedule export**.

- **By e-mail**, if your Atlas can send mail. Viewers can only send to themselves; Editors also to others who can open the view. An attachment can be up to 15 MB.
- **By webhook**, for Managers, on shared views.

You can **Pause**, **Resume**, **Remove** or **Send now** at any time. If someone else set it up, choose **Stop sending to me**.
