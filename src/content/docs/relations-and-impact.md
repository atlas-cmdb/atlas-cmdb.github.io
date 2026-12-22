---
title: Relations and impact
description: Link assets, and see what an outage or maintenance would affect.
keywords: dependencies depends on hosted on part of diagram graph redundancy group single point of failure outage what breaks cluster
---

## Add a relation

1. Open an asset and go to **Relations**.
2. Choose **Add relation** and search for the other asset.
3. Pick a type and choose **Add Relation**.

![The Relations tab of the server db-01, with the services it supports and the diagram](docs-relations "The **Relations** tab (1), the switch to the impact (2) and **Add relation** (3).")

A relation has a direction: *this asset* depends on *the other one*.

| Type | Use it when | If the other asset fails |
| --- | --- | --- |
| **Depends on** | this asset needs the other one | this asset goes down |
| **Part of** | this asset is a component of the other | this asset goes down |
| **Hosted on** | this asset runs on the other; one host at a time | this asset goes down |
| **Derived from** | this asset was made from the other | no effect |
| **References** | this asset uses or points to the other | this asset is degraded |

*Part of* also works the other way: when a component fails, the whole is degraded. *Depends on*, *Part of* and *Hosted on* can't form a circle.

## See the impact

Under **Diagram and impact**, choose a view:

- **Relations** shows the assets around this one, up to 4 steps away.
- **If it goes down** shows everything an outage would affect.
- **If it goes into maintenance** does the same for planned work.

![An impact diagram: a network switch goes down and takes servers, databases, applications and services with it](docs-impact "What goes down with one network switch. The server db-01 is only at risk, because it is connected to a second switch.")

The impact views list each affected asset with the reason under **Why**, and the owners to tell under **To notify**. Use **Planned work** to count maintenance that is already scheduled: right now, or in the next 7 or 30 days.

A **Single point of failure** label means that this asset failing on its own takes others down.

## Redundancy groups

By default, one failing dependency takes the asset down. If you have two database servers and need only one, say so:

1. Give the asset at least two relations of the same type, for example *Depends on* both servers.
2. Under **Redundancy groups**, choose **Add group**.
3. Set **Healthy targets needed**, here 1.

While enough targets are healthy the asset stays up and shows as *at risk*. Below that number it goes down.

## How states pass on

When the state of an asset changes, Atlas updates the assets it affects, as many steps away as needed. When the cause is resolved, those states go back. A state that someone set by hand stays.
