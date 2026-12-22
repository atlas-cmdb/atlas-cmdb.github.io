---
title: AI assistants (MCP)
description: Ask an AI assistant about your infrastructure, with the access you choose.
keywords: mcp model context protocol ai claude chatgpt copilot llm assistant chatbot
---

Each organisation can have its own MCP server. MCP, the Model Context Protocol, is a standard way for AI assistants to use other systems. An assistant can then answer questions such as "Which critical servers have no owner?" or "What is affected if this switch goes down?"

## Set it up

You need the Manager role.

1. Go to **Settings → MCP** and choose **Set up MCP**.
2. Choose **Read only** or **Read and write**, and create the credential.
3. Copy the **Server URL** and the **Bearer credential**. The credential is shown only once.
4. Enable MCP.
5. Add the server to your assistant with that address and credential.

The address looks like this:

```
https://atlas.example.com/api/v1/mcp/<organisation id>
```

> [!TIP]
> Start with **Read only**. The assistant can then look things up but change nothing.

## What an assistant can do

It can search and filter assets, read categories, relations, history and quality findings, and work out impact. With write access it can also add and change assets. Every change is in the asset's history.

## Keep in mind

- What an assistant reads is sent to the company that provides it. Check that your organisation allows this.
- A read-only credential doesn't get [sensitive field](/docs/roles-and-access/#sensitive-fields) values.
- **Disable MCP** closes the server for everyone but keeps the credentials. Revoke those under **API tokens**.
