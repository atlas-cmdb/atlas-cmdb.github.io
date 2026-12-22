---
title: Teams
description: Let teams own assets, and fill them from your identity provider.
keywords: group owner team lead sso oidc entra azure keycloak sync mapping
---

A team can own assets, receive notifications, share views and get access to a category. Being in a team doesn't change someone's role in the organisation.

## Create a team

You need the Manager role.

1. Go to **Settings → Details → Teams** and choose **Create team**.
2. Add members. Make someone **Lead** if they should approve [change records](/docs/changes/) for the team's important assets and manage its shared views.

![The Teams page with the team Platform opened](docs-teams "Open a team to add members and choose who leads it.")

Before you remove a team, give its assets another owner.

## Use groups from your identity provider

Instead of adding people by hand, let the groups in your sign-in system decide. An instance administrator sets this up under **Teams**, on the page for identity provider groups:

1. Enter the **Provider group ID**.
2. Choose an organisation role, a team with a team role, or both.
3. Choose **Add mapping**.

What to expect:

- A mapping takes effect the next time someone signs in.
- With several matching groups, the highest role counts.
- A mapping with only a team makes new members Viewer.
- Someone who leaves the group loses the access it gave. The last Manager is kept.
- Members you added by hand keep the role you gave them.
