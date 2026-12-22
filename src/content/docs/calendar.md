---
title: Calendar and maintenance
description: Plan work on your assets, and get a warning when it clashes.
keywords: event schedule maintenance window outage freeze recurring repeat conflict overlap planning
---

The calendar shows events, notes and dates recorded on assets. If you don't see **Calendar** in the sidebar, the administrator of your Atlas hasn't switched it on.

Switch between **Month**, **Week**, **List** and **Timeline**. A phone starts with the list.

![The calendar for one month with maintenance windows](docs-calendar "Choose how to show the calendar (1) or add an event (2).")

## Plan an event

You need the Editor role.

1. Choose **Add event**, or click a day.
2. Enter a title and choose the kind:
   - **Event:** information only.
   - **Maintenance window:** linked assets count as in maintenance.
   - **Planned outage:** linked assets count as down.
3. Set the date or period, and whether it repeats.
4. Choose who sees it: **Personal** or **Organization**.
5. Under **Attach assets**, link the assets it is about.
6. Choose **Create event**.

![The Add event window with title, kind, visibility and repeat](docs-new-event "The window for a new event. **Kind** decides whether linked assets count as down.")

For a repeating event, Atlas asks whether you want to edit one occurrence or the whole series.

## Conflicts

When you save a window with linked assets, Atlas checks it against other planned work and warns about:

- overlapping windows;
- windows that are safe on their own but together take something down, such as both halves of a redundant pair;
- impact on critical production assets;
- a change freeze.

It is a warning: submit again to save anyway.

## Change freezes

A freeze marks a period in which High and Critical assets shouldn't change. A Manager plans one with **Change records → Plan a freeze**. Without a choice of environment it covers production, and without a category it covers all of them.

While a freeze is active, every page shows a banner. What happens to changes is set in **Change records → Preferences**:

- **Warn and record:** the change goes through and is marked.
- **Require a reason or change record:** the change is refused without one of the two.
