---
title: Get started
description: Tests what your app promises, fixes and revalidates the broken pieces, and keeps the promise.
# The title that a shared link to the docs shows.
head:
  - tag: meta
    attrs:
      property: 'og:title'
      content: Makes your code keep its promises.
---

Your docs make promises, such as "Only its author and editors can see a draft." Teruji tests whether your app keeps them. [How it works](/docs/how-it-works)

For now, it works with API backends that use PostgreSQL. You need git, [uv](https://docs.astral.sh/uv/), a running Docker and a coding agent. [What works today](/docs/limits#what-works-today)

To see it work first, [try it on our sample app](#try-it-on-our-sample-app).

## 1. Let your agent write tests

Open your project in your coding agent, and paste this:

```prompt
Write a Teruji profile for this project. Run `uvx --from git+https://github.com/terujihq/teruji teruji profile guide` and follow all of what it prints.
```

Your agent writes a profile: promises from your docs, and tests for each one. Where your docs and your app disagree, it asks you which one is right. In our only timed test, this took about 45 minutes.

Your agent costs what it always costs you, and your code goes to the company behind it. [What the prompt does](/docs/step-by-step#what-your-agent-does)

## 2. Find the bugs

At the end, your agent gives you a command like this one:

```sh
teruji run --profile ~/.teruji/my-api --repo ~/code/my-api
```

It tests a copy of your app in Docker, with a new database. It is free, and sends your code nowhere. You get a report of the broken promises. [What it looks like](/docs/step-by-step#when-you-run-it)

## 3. Fix them

Fixing costs money, needs an API key, and sends your code to [the model](/docs/limits#where-your-code-goes) that writes the fixes. Add `--fix` and a cost limit to the same command:

```sh
teruji run --profile ~/.teruji/my-api --repo ~/code/my-api \
  --fix --max-usd 5
```

Teruji stops when the cost it has counted reaches your limit, here $5. Calls to the model that have already started still finish, so a run [can cost more](/docs/limits#what-it-can-cost). If you give no limit, it is $50.

If you have no API key yet, Teruji tells you where to create one and where to save it.

Each fix is one commit on the branch `stabilized` in your project. Read them with `git log -p main..stabilized`. If you agree, merge them with `git merge stabilized`, or [open a pull request](/docs/commands#open-a-pull-request).

## Try it on our sample app

This command plants a bug in a small blog app, and finds it:

```sh
uvx --from git+https://github.com/terujihq/teruji teruji try
```

It is free, takes a few minutes, and needs no coding agent. With `--fix`, it also fixes the bug, which costs money. [Our run cost $0.83](/docs/how-it-works#a-fix-from-our-own-run)
