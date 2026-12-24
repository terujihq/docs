---
title: Limits, cost and privacy
description: What works today, where your code goes, what a run can cost and what Teruji does to your computer.
---

## What works today

- Only API backends with PostgreSQL. Websites, mobile apps and command line tools don't work yet. More is on the way.
- No Redis, message queue or other service next to the app, unless the app can run without it.
- Your app must read its database address from environment variables, such as `DATABASE_URL`, or `DB_HOST` and `DB_PASSWORD`. An address that is only in a config file doesn't work yet.
- Any language should work, because Teruji talks to your app over HTTP. We've only tried Python.
- We've only tried it on a Mac with Apple silicon and Colima.

Teruji tests what your docs say. If your docs say little, Teruji finds little.

## How well it works

We measured it only on our own small app. It found 30 of the 40 bugs we planted and fixed all 30, with no wrong fix. On 30 copies with a harmless change, it raised no false alarm. Expect less on your app.

Because of the 10 it missed, we added a [last search](/docs/how-it-works#revalidate): Teruji now also runs its hidden tests to look for bugs. We ran those 10 again, 3 times each. It found and fixed 7 of them in every run, with no wrong fix. This doesn't make it 37 of 40, because we built the search for these 10. We don't know yet how many other bugs it finds. [All results](https://github.com/terujihq/teruji/blob/main/exam/score.md)

## Where your code goes

Fixing needs an Anthropic API key and sends your code to Anthropic. There, Claude Opus 5.6 writes the fixes, reviews them and suggests new tests. Keys from other companies don't work yet.

| Step | What is sent |
|---|---|
| Your agent writes the profile | Your docs and code go to the company behind your agent, as always when you use it |
| Find bugs | None of your code |
| Fix, Revalidate and Discover | Your code and your promises with their tests go to Anthropic, with the requests, answers, logs and test data of the failed test |

Teruji sends nothing to us.

When Teruji fixes a bug, Claude can read every file in the commit that you test. It never gets the git history. If a password is in that commit, Teruji can send it too.

## What it can cost

| Step | Cost |
|---|---|
| Your agent writes the profile | What your agent costs you. Teruji's own check is free |
| Find bugs | Free |
| Fix bugs | You pay Anthropic. A run stops at $50, or at your own `--max-usd` |
| `teruji try --fix` | Stops at $2 |

On our small app, fixing one bug cost less than $1.

## What it does to your computer

- Your app runs in Docker, with a new database and no internet.
- Before that, Docker builds your app with internet access, like any `docker build`.
- In your project, Teruji only adds the branch `stabilized`.
- Teruji keeps its files in 3 folders. `~/.teruji` holds your profiles and their runs, `~/.config/teruji` your API key and `~/.cache/teruji` the rest.
- Docker keeps the images it downloaded.

To uninstall Teruji, delete these 3 folders, and run `uv tool uninstall teruji`. This also deletes your profiles, your reports and your API key.

Saved runs hold full requests and answers, with the logins of the test users. Read them before you share them.

Containers protect your computer less than a separate virtual machine. Don't use Teruji on code that you wouldn't run yourself. [Security](https://github.com/terujihq/teruji/blob/main/SECURITY.md)
