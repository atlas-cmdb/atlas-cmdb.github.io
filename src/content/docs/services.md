---
title: Services
description: See the health of what your users rely on, and report its availability.
keywords: business service application service sla uptime availability report percentage starter categories
---

A service is what people notice when it fails: e-mail, the website, the payroll system. Atlas works out its state from everything it depends on.

## Set up services

A Manager can use **Services → Add starter categories**. It adds the ones you don't have yet: Business Service, Application Service, Application, Server, Database and Network. Existing categories don't change.

To use a category of your own, open its **Settings → General** and set **This category holds** to *Business services* or *Application services*. It then gets the fields *Service owner*, *SLA tier* and *Support hours*.

## Relate them

Add relations from the top down:

- a business service **depends on** application services;
- an application service **depends on** applications and databases;
- applications and databases are **hosted on** servers;
- servers **depend on** the network.

## Follow their state

**Services** lists them with the worst state first. A service's own page shows what causes its state, what it depends on, its owners, planned work for the next 30 days, change records and quality findings.

![The Services page with business services and application services](docs-services "All services, with the **Availability report** (1) and **Add service** (2).")

Atlas uses the worst state that reaches the service. [Redundancy groups](/docs/relations-and-impact/#redundancy-groups) count: if one of two databases is down and one is enough, the service stays up.

![The page of the service Customer portal with planned maintenance](docs-service "The page of one service, with the maintenance that will affect it.")

To go the other way, **Supports services** on an asset's *Relations* tab names the services that suffer when it fails.

## Availability report

Choose **Services → Availability report**, then 3, 6, 12 or 24 months. You can download it as CSV.

- Months follow UTC.
- Planned downtime doesn't count against availability. Downtime is planned when the cause was in maintenance, or in a maintenance or outage window in the calendar.
- Degraded time is shown separately and doesn't lower the percentage.

> [!NOTE]
> The report looks back using today's relations. If you removed a dependency last week, the time it was down before that is no longer in the report.
