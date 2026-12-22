---
title: Agents
description: Reach devices inside your network without opening your firewall.
keywords: agent register token network scan credentials snmp redfish firewall outbound policy toml offline
---

An agent is a small program that runs inside your network. It asks Atlas for work, does it locally and sends back the result. It only makes outgoing connections, so you don't have to open a port.

A policy file on the agent decides what it may do. Atlas can't change that file.

## Register an agent

You need the Manager role, and a machine in the network with the [Atlas agent](https://github.com/atlas-cmdb/agent) installed.

1. Go to **Settings → Agents** and choose **Register agent**.
2. Add tags if you like, for example the location. Choose **Create token**.
3. Run the command that Atlas shows on the machine. The token works once, for 24 hours.
4. Set what the agent may do in `/etc/atlas-agent/atlas-agent.toml`.
5. Start it:

```
atlas-agent run
```

![The Agents tab in the settings](docs-agents "The **Agents** tab (1), **Register agent** (2) and **Add credential** (3).")

The agent now shows as **Online**.

## Credentials for devices

If devices need a login, choose **Add credential** on the same tab. Atlas supports username and password, bearer token, request header, SNMP v2c and SNMP v3.

The credential is encrypted for each agent and can't be viewed again. An agent that you register later doesn't have it yet: choose **Enter a new value** to share it with that agent too.

## Check what it does

**Recent jobs** shows the last 50 jobs. A job that no agent picks up expires after 15 minutes. If that happens, check that:

- the agent is online;
- its tags match what the extension asks for;
- its policy file allows the action.

Choose **Revoke agent** to cut off an agent you no longer trust or use.
