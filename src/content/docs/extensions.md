---
title: Extensions
description: Add data centre management, ticketing, network discovery and more.
keywords: integration plugin addon store dcim zammad redfish network scan ipam ip address install update rollback permissions registry
---

Extensions add pages, fields and integrations to Atlas. They are signed, run apart from Atlas, and get only the permissions you approve.

| Extension | What it adds |
| --- | --- |
| **DCIM** | Rooms, racks and power, with real devices from the [device library](https://registry.atlas-cmdb.com/device-templates/). Paid |
| **IP Address Management** | Networks and IP addresses |
| **Network Scan** | Finds devices on your network, through an [agent](/docs/agents/) |
| **Redfish** | Hardware health from your servers, through an agent |
| **Zammad** | Tickets next to the asset they are about |

See the [extension registry](https://registry.atlas-cmdb.com/) for the current list.

## Switch one on for your organisation

1. A Manager opens **Settings → Extensions** and chooses **Enable**.
2. Read which permissions it asks for, then choose **Approve and enable**.
3. Choose **Configure** if it has settings.

If you can't enable an extension, an instance administrator hasn't made it *Self-service*. Ask them to enable it for you.

If an update needs more permissions, the extension keeps working with the old ones until you choose **Approve new permissions**.

### Switch it off

Disabling hides an extension and keeps its data, so you can enable it again later. To erase everything it stored for your organisation, choose **Remove data**.

## Install and update

This is for instance administrators, under **Admin dashboard → Extensions**.

- **Store** lists what you can install.
- **Availability** decides who can use it: nobody, only organisations you assign it to, or every Manager who wants it (*Self-service*).
- **Automatic updates** install smaller updates that need no new permissions.
- **Roll back** returns to the previous version and turns automatic updates off.
- **Registries** lets you add a source of your own.

Some extensions run in a container and need the [extension runner](/docs/installation/#run-extensions).

## Build your own

The [extension SDK](https://github.com/atlas-cmdb/extension-sdk) has what you need, and the [open source extensions](https://github.com/atlas-cmdb/extensions) are good examples.
