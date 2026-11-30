---
title: "About"
description: "I'm Koen van der Borght, a senior developer and tech lead at Gomocha, and the developer behind BorgDock, Glyphkin and the Klink games."
layout: about
fullName: "Koen van der Borght"
photo: /profile.jpg
intro: "I'm a senior developer and tech lead at [Gomocha](https://www.gomocha.com). I joined as an intern in 2016 and stayed. These days I'm leading FSP Horizon, a rebuild of our field service platform, and in my own time I build [BorgDock](https://borgdock.dev/) and a few other projects you can find on [borght.dev](https://borght.dev/). I like code where the names and structure explain what's happening."
experience:
  - period: "2022-now"
    role: "Tech lead"
    org: "Gomocha"
    summary: "Led the migration from .NET Framework 4.8 to .NET 8. Started FSP Horizon on .NET Aspire and React, then brought teammates into the rebuild."
  - period: "2019-2022"
    role: "Senior developer"
    org: "Gomocha"
    summary: "Worked on the field service platform's UI, backend, and build and deployment pipelines."
  - period: "2017-2019"
    role: "Developer"
    org: "Gomocha"
    summary: "Joined full-time after my internship. Worked across the application and its infrastructure."
  - period: "2016-2017"
    role: "Intern"
    org: "Gomocha"
    summary: "Started working on the field service platform."
highlights:
  - period: "2026"
    title: "FSP Horizon"
    summary: "Set up the new platform on .NET 10, Aspire, and React before teammates joined for feature work. Built the CI pipeline to deploy PRs to staging and run integration and Playwright tests."
  - period: "2026"
    title: "Ortec route optimization"
    summary: "Integrated Ortec's optimization engine with the platform. Added synchronization, webhook handling, and flows for batch planning, single routes, and appointment timeslots."
  - period: "2026"
    title: "Workspace Designer"
    summary: "Rebuilt the workspace editor, including layout controls, visibility rules, and checks for conflicting edits. Added Playwright tests and removed the old implementation after cutover."
  - period: "2026"
    title: "Automated test and security fixes"
    summary: "Built scheduled agents that investigate failing E2E tests and security alerts, verify fixes, and open PRs. A follow-up loop handles CI failures and review comments."
  - period: "2026"
    title: "Running across Kubernetes pods"
    summary: "Added a SignalR Redis backplane and distributed caching so requests and live updates work across pods. Adjusted health probes and deployment settings, then checked the result with k6 load tests."
  - period: "2025"
    title: "Replacing Ranorex with Playwright"
    summary: "Migrated UI tests to Playwright. Removed nested retries, fixed unreliable dropdown interactions, and improved the diagnostics available when CI fails."
stack:
  - { name: "C#",          level: "core"  }
  - { name: ".NET 10",     level: "core"  }
  - { name: "Aspire",      level: "core"  }
  - { name: "SQL Server",  level: "core"  }
  - { name: "Azure",       level: "core"  }
  - { name: "TypeScript",  level: "core"  }
  - { name: "React",       level: "often" }
  - { name: "Playwright",  level: "often" }
  - { name: "Kubernetes",  level: "often" }
  - { name: "Tauri",       level: "side"  }
  - { name: "Rust",        level: "side"  }
  - { name: "C++",         level: "side"  }
  - { name: "SwiftUI",     level: "side"  }
  - { name: "ESP32",       level: "side"  }
  - { name: "Claude Code", level: "daily" }
  - { name: "Codex",       level: "daily" }
currently:
  - { label: "porting", title: "FSP Horizon", summary: "With Fable and Astra, I'm now porting features and services in days. That used to take weeks." }
  - { label: "building", title: "BorgDock", summary: "A desktop app for tracking pull requests, CI results, Azure DevOps work items, and worktrees. Built with Tauri, React, and Rust." }
  - { label: "building", title: "Glyphkin", summary: "An ESP32 desk companion that shows which of my coding agents are running or waiting on me. I'm designing the enclosure to print on my Bambu Lab X2D." }
  - { label: "shipping", title: "Klink", summary: "Two puzzle games around a little robot you rebuild: Klink Sudoku is on the App Store, Klink: Goods Sort is next." }
  - { label: "writing", title: "Notes from my own workflow", summary: "BorgDock, my development setup, and what changes when I work with coding agents." }
  - { label: "tinkering", title: "3D printing", summary: "Trying things on my Bambu Lab X2D, and building Restrol to keep track of leftover filament." }
certifications:
  - { name: "Professional Scrum Master II", date: "2024-09-02", short: "PSM II" }
  - { name: "Professional Scrum Master I", date: "2024-02-12", short: "PSM I" }
offTheClockBlocks:
  - "Movie nights with my wife Selina. Usually Marvel or Harry Potter."
  - "Dad to Niya."
  - "Mechanical keyboards: an Ergodox with Gateron Browns and a Keychron Q1 with Zealios 67g."
---
