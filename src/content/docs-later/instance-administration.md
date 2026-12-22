---
title: Instance administration
description: Manage organisations, users and extensions for the whole server.
keywords: admin dashboard administrator create organisation organization delete user account grant superuser
---

An instance administrator looks after the whole Atlas server. Open **Admin dashboard** in the top bar; only administrators see it.

![The Instance administration page](docs-admin "**Extensions** (1), **Add Organization** (2) and **Users & access** (3).")

## Add an organisation

1. Choose **Add Organization**.
2. Enter a name. Tick the option to start with categories for services, applications, servers, databases and networks if you want a head start.
3. Open the organisation and choose **Add member** to give it a Manager.

## Manage people

Under **Users & access** you can add someone to an organisation, change their role, make them administrator or delete their account.

There are two ways to become an administrator:

- another administrator chooses **Grant instance admin**;
- your sign-in provider puts you in the group set in [`SECRET_INSTANCE_SETTINGS_INSTANCE_GROUP_ADMIN`](/docs/configuration/#sign-in-and-administrators).

The last administrator can't be removed.

## Manage extensions

Install and update them under **Extensions**, and choose who can use them. See [install and update](/docs/extensions/#install-and-update). To enable an extension for one organisation, open that organisation.
