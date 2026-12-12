---
title: "What I use"
description: "My Windows laptop, Mac mini, phone, keyboards and the tools that tie them together."
aliases: ["/setup/"]
---

I can start a task from my phone and check the pull request at my desk. The bit I kept getting wrong was remembering which terminal belonged to which branch.

## At my desk

On my Windows laptop, I use Windows Terminal and a shared PowerShell profile. The command `run` opens the base repository and five Git worktrees. I give each one a colour and its own range of ports.

{{< demo "worktrees" >}}

![Six Windows Terminal panes in different colours](/images/my-setup/02-run-a-layout.png "My base repository and five worktrees in Windows Terminal")

I use `nb` to start a branch and `cicheck` to run the same checks locally that run in CI. I wrote up [how I run several copies of the same Aspire app](/series/my-setup/02-my-ai-first-dotnet-aspire-development-setup/).

## On my phone

I use Termius to connect to my Mac mini over Tailscale. With tmux I can lock my phone, do something else and come back to the same session. Here’s [how I set that up](/series/my-setup/01-claude-code-on-my-phone/).

## Between pull requests

I work with Claude Code and Codex. I use T3 Code to work across branches, and [BorgDock](https://borgdock.dev/) to check builds, reviews and Azure DevOps work items from the tray.

![Pull requests and checks in BorgDock](/images/projects/borgdock.webp "BorgDock on the desktop")

## Away from the screen

I switch between an ErgoDox with Gateron Browns and a Keychron Q1 with Zealios 67g switches. My Bambu Lab X2D has given me two more projects, a case for [Glyphkin](/lab/#glyphkin) and [Restrol](https://borght.dev/restrol/) to keep track of leftover filament.
