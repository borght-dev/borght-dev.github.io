---
title: "What I use"
description: "How I use T3 Code on desktop and phone, review pull requests with BorgDock Review on iOS, and work with Vera at Gomocha."
lastmod: 2026-12-12
aliases: ["/setup/"]
---

At Gomocha I lead the rebuild of our field service platform, FSP Horizon. I rarely run it locally these days. I usually review the screenshots, recordings, or test results that Claude or Codex posts on the pull request or in [T3 Code](https://t3.codes/).

I use it on my desktop and my phone. Each task gets its own thread and Git worktree, so Claude Code and Codex can work in parallel on the same repo.

## Reviewing pull requests on my phone

At my desk I use [BorgDock](https://borgdock.dev/) to keep track of pull requests, builds, and review comments. For my iPhone I built a separate iOS app, **BorgDock Review**. I can open the linked Azure DevOps work item, read the diff, and see what changed since my last review.

For a layout bug I ask Claude or Codex for before and after screenshots at the same screen size. For an interaction I want a short recording. If a filter disappears after a reload, show me the reload.

## Vera at Gomocha

I set up **Vera**, an agent that picks up bugs on its own and opens pull requests. Vera.Node is the .NET service that decides what to run next and starts a Claude or Codex session for the job.

Vera fixes failing end-to-end tests and improves tests that already pass. Take that filter example. A test can happily click Save, see a success message, and pass even if the filter is gone the next time you open the page.

{{< demo "review" >}}

Anyone at Gomocha can also ask Vera a question in Microsoft Teams. If a colleague wants to know why the platform behaves a certain way, Vera can look through the code and related work items and answer in the same chat.

## My Mac mini and Windows laptop

I keep my dotfiles in one Git repo that syncs every 15 minutes. Claude Code and Codex share the same instructions and skills across both machines. [Glyphkin](/lab/#glyphkin), the little ESP32 display on my desk, tells me when an agent is waiting for an answer.

My QMK layout for the NuPhy Air75 V2 lives in there too. On Windows, double-tapping `Print Screen` sends `Win+Shift+S`.

I wrote about [my earlier terminal setup](/series/my-setup/) in May 2026.
