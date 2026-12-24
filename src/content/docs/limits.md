---
title: Limits, cost and privacy
description: What works today, where your code goes, what a run can cost and what Teruji does to your computer.
---

## What works today

For now, Teruji works with API backends that use PostgreSQL. More is on the way.

| | Works | Not yet |
|---|---|---|
| App | API backends. We've only tried Python | Websites, mobile apps and command line tools |
| Database | PostgreSQL. The tests run on the standard version 17 | Other databases, and extensions that don't come with PostgreSQL |
| Database address | In environment variables, such as `DATABASE_URL`, or `DB_HOST` and `DB_PASSWORD` | Only in a config file |
| Other services | Your app can run without them | Your app needs a cache or a message queue |
| Features | Those that need no internet | Those that call an outside API |
| Docs | Your README, or other docs in the same repository | A docs website that lives elsewhere |
| Repository | Git | Files in Git LFS, and git submodules |
| Computer | A Mac. On Linux we've only run the sample app, and without a fix | Windows is untried |

To check your project in a few seconds, [run one command](/docs/commands#the-commands-your-agent-uses).

If your project has more than an API, such as a website, Teruji tests only the API. Other languages than Python may work, because Teruji talks to your app over HTTP. If you try one, [tell us what happened](https://github.com/terujihq/teruji/issues/new/choose).

Teruji tests what your docs say. If your docs say little, Teruji finds little.

## How well it works

We measured it only on our small sample app. It found 30 of the 40 bugs we planted and fixed all 30, with no wrong fix. We also made 30 harmless changes, and it raised no false alarm. Expect less on your app. [All results](https://github.com/terujihq/teruji/blob/main/exam/score.md)

## Where your code goes

The model writes the fixes, reviews them and suggests new tests. It doesn't run on your computer.

| Step | What is sent |
|---|---|
| Your agent writes the profile | Your docs and code go to the company behind your agent, as always when you use it |
| Find bugs | None of your code |
| Fix, Revalidate and Discover | Your code and parts of your profile go to the model. The full list is below |
| `teruji pull-request`, if you use it | The fixes, the broken promises, what was wrong and the model's explanation go to your project on GitHub, with your own login |

Teruji sends nothing to us.

Fixing sends your code to the company that runs the model, and you need an API key from there. Keys from other companies don't work, and a subscription to a chat app is not enough. `teruji run --help` names that company, and so does a run that found bugs without fixing them.

In a run that fixes, the model can read:

- Every file in the commit that you test, but not the git history or files such as `.env` and `.env.production`
- Your promises and their tests
- The logins of the test users from your profile's `app.yaml`, and its other values if your app prints them
- The requests, answers, logs and test data of each test that fails
- The output when your app doesn't build or start with a fix
- The answers that a fix changes in other tests

If a password or a key is in one of these, for example in `prod.env`, Teruji can send it too. Everything in `app.yaml` can reach the model, so only made-up keys and passwords belong there. Your agent writes that file. If you find a real key in it, ask your agent to put a made-up one there. Your app has no internet in the tests.

The session that writes a fix never gets the hidden tests. Keep your profile outside your project, as the guide does. If it is in that commit, the model can read the hidden tests too.

## What it can cost

Teruji itself is free and open source.

| Step | Cost |
|---|---|
| Your agent writes the profile | What your agent costs you |
| Find bugs | Free |
| Fix bugs | You pay for the model, with your own API key. Teruji stops a run when the cost it has counted reaches $50, or your own `--max-usd` |
| `teruji try --fix` | Stops when the cost it has counted reaches $2. Ours cost $0.83 |

On our sample app, fixing one bug cost less than $1. Teruji counts a call to the model when its answer ends, from the model's list prices. When the limit is reached, no new call starts, but calls that have already started still finish. So a run can cost more than its limit. A call that breaks off before its answer starts is not counted. One that is under way when you stop Teruji may not be counted either. Your bill can then be higher than the cost that Teruji shows.

You can also set a monthly spend limit where you created your API key. When your usage reaches it, the model takes no more requests. We haven't tried that with Teruji yet.

## What it does to your computer

- Your app runs in Docker, with a new database and no internet.
- Before that, Docker builds your app with internet access, like any `docker build`.
- Teruji doesn't touch your own database. It starts its own PostgreSQL in Docker.
- In your project, Teruji only adds the branch `stabilized`.
- If `teruji` is missing, your agent installs it with `uv tool install`. If it is still not found, your agent runs `uv tool update-shell`, which adds a line to your shell's start file.
- Teruji keeps its files in 4 folders:
  - `~/.teruji`: your profiles, with the reports and files of their runs
  - `~/.local/share/teruji`: the results of your runs
  - `~/.config/teruji`: your API key
  - `~/.cache/teruji`: the rest
- Docker keeps the images it downloaded.

To uninstall Teruji, delete these 4 folders, and run `uv tool uninstall teruji`. This also deletes your profiles, your reports and your API key.

Saved runs hold full requests and answers, with the logins of the test users. Read them before you share them.

Containers protect your computer less than a separate virtual machine. Don't use Teruji on code that you wouldn't run yourself. If somebody else wrote the profile, only use it if you trust them. It says how your app is built and started. [Security](https://github.com/terujihq/teruji/blob/main/SECURITY.md)
