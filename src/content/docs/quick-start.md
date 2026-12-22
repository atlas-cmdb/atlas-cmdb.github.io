---
title: Quick start
description: From an empty organisation to an inventory that shows what depends on what.
keywords: begin first steps tutorial setup onboarding
---

You need the Editor or Manager role in an organisation. If you only see information and no buttons to change it, ask a Manager for [another role](/docs/roles-and-access/).

## 1. Add a category

1. In the sidebar, choose **Add category** next to *Categories*.
2. Give it a name, for example *Server*. Leave **Part of** on *None* for a top-level category.
3. Choose **Add Category**.
4. Open the category, then **⋮ → Settings → Fields**, and use **Add field** for what you want to record, such as a serial number.

![The page of the category Server, with its menu open](docs-category-menu "Choose **⋮** (1) and then **Settings** (2) on the page of a category.")

> [!TIP]
> A Manager can add a ready-made set instead: **Services → Add starter categories** creates Business Service, Application Service, Application, Server, Database and Network.

## 2. Add your assets

For a few assets, open the category and choose **Add Asset**. The name is the only fixed field you must fill in; the category can require more.

![The category Server with its assets as cards](docs-category "A category: filter and save as a view (1), list or cards (2), menu (3) and **Add Asset** (4).")

For a longer list, [import a spreadsheet](/docs/importing/).

## 3. Relate them

1. Open an asset and go to its **Relations** tab.
2. Choose **Add relation** and search for the other asset.
3. Pick the relation type. An application is *Hosted on* a server; a service *Depends on* an application.

## 4. See the impact

Still on **Relations**, find **Diagram and impact** and switch to **If it goes down**. Atlas lists what would be affected and why.

## 5. Fill in the critical data

On the **Details** tab, set the criticality, environment and owner. Atlas treats unknown values as a risk, so this is what makes the reports useful.

## Next

- [Find your way around Atlas](/docs/finding-your-way/)
- [Save the lists you use often](/docs/views-and-exports/)
- [Set rules that keep the data correct](/docs/data-quality/)
