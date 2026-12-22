---
title: Change records
description: Get approval for a change, plan it, and link what was actually changed.
keywords: change management approval request rfc draft approve reject plan freeze reason ticket
---

A change record describes a planned change, who approved it and what it touched. Find them under **Maintain → Change records**.

![The Change records page with three records](docs-changes "**Change records** in the sidebar (1), **Plan a freeze** (2) and **New change record** (3).")

## From draft to closed

| Status | What happens next |
| --- | --- |
| **Draft** | The author fills in the details, then chooses **Submit for approval** |
| **Submitted** | An approver chooses **Approve** or **Reject**, with a reason |
| **Approved** | The change is carried out, then **Mark implemented** |
| **Implemented** | **Close record** when the result is checked |
| **Rejected** | **Return to draft** or close it |

Managers can approve. So can the lead of a team that owns a High or Critical asset in the change. The details can only be edited while the record is a draft.

![An approved change record with the assets it affects](docs-change "An approved record. **Affected assets** shows what the planned window does to each asset.")

## Create one

1. Choose **New change record**.
2. Fill in the title, description and risk. Add a ticket reference if you have one.
3. Link the maintenance or outage windows in which it happens.
4. Choose **Create draft**.

## Link your changes to it

On an approved record, choose **Link my changes to this record**. What you change in this organisation from then on, in this browser, appears on the record. Choose **Stop linking my changes** when you're done.

## Let Atlas make the changes

You can add the changes themselves to the record as a plan, up to 100: change, add or remove assets, and add or remove relations. Atlas shows beforehand what would change, including the effect on related assets.

After approval, choose **Apply now**, or tick **Apply automatically when the window starts** in the plan. A plan is applied as a whole: if one change is refused, none is made and the record shows why.
