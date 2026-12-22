---
title: Roles and permissions
description: Who can see, change and delete what, and how to protect sensitive data.
keywords: permissions viewer editor manager administrator admin rights invite add member user confidential secret restricted password hidden
---

## The three roles

Everyone in an organisation has one role.

| | Viewer | Editor | Manager |
| --- | --- | --- | --- |
| View and search the inventory | Yes | Yes | Yes |
| Save personal views, arrange the overview | Yes | Yes | Yes |
| Confirm assets they own | Yes | Yes | Yes |
| Add and change assets, categories and relations | | Yes | Yes |
| Import, bulk edit and merge | | Yes | Yes |
| Plan events | | Yes | Yes |
| Request removal | | Yes | Yes |
| Restore or permanently delete | | | Yes |
| Manage members, teams, tokens and extensions | | | Yes |

An **instance administrator** runs the whole Atlas server and isn't a role in an organisation.

![The settings of an organisation on the Details tab](docs-settings "Managers find almost everything under **Settings** (1): in the tabs (2), and on **Details** the pages for teams, tags, rules and webhooks (3).")

## Add a member

1. Ask the person to sign in to Atlas once, so their account exists.
2. Go to **Settings → Members** and choose **Add member**.
3. Choose their role. The default is Viewer.

![The Members tab with five members and their roles](docs-members "The **Members** tab (1), **Compare roles** (2) and **Add member** (3).")

An organisation always keeps at least one Manager. Make someone else Manager before you step down.

Members with the badge **Identity provider** got their role from your sign-in system. Change it [there](/docs/teams/#use-groups-from-your-identity-provider).

## Access to one category

Give a member or team the Editor or Manager role on a single category in its **Settings → Access**. It also covers the categories below it.

![The Access tab in the settings of a category](docs-access "The **Access** tab (1). Choose a member or team and a role, then **Give role** (2).")

A category role only adds rights: the strongest role counts. Work that spans the organisation, such as imports, bulk edits and the calendar, still needs the organisation role. To move an asset, someone needs the role on both categories.

## Sensitive fields

People who can't edit an asset see `••••` instead of a sensitive value. Password fields are always sensitive; other fields can be marked **Sensitive** in the category.

- Sensitive values are left out of filters, view columns, view exports and history, for everyone.
- A search only matches them for people who may see them.
- An API token needs write access to read them.

## Restricted assets

Atlas can hide assets classified as *Confidential* or *Secret*. They are then visible only to Managers, the owner, members of the owning team and people who were given access. You can't switch this on in the app yet, so ask whoever runs your Atlas whether it is in use. In an impact analysis or service, others see that there are hidden assets, but not which ones.
