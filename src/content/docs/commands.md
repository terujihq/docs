---
title: Commands
description: What each Teruji command does, and the options that matter.
---

To see all options of a command, add `--help`.

## The commands you use

| Command | What it does |
|---|---|
| `teruji run` | Tests your app, and fixes what's broken |
| `teruji try` | Finds a planted bug in our sample app. With `--fix`, it also fixes the bug, for at most $2 |

## Options of `teruji run`

| Option | What it does |
|---|---|
| `--pack <folder>` | The folder `pack` in your profile |
| `--repo <folder>` | Your project |
| `--no-fix` | Only finds bugs. Free, and needs no API key |
| `--max-usd <dollars>` | Stops at this cost. 50 if not given |
| `--max-hours <hours>` | Stops after this time. 8 if not given |

A run that stopped at a limit can continue. Give the folder of your runs with `--state`, before `run`. `<run>` is the name of the run's folder there. The new limit is for the whole run, including what it already spent:

```sh
teruji --state ~/.teruji/my-api/runs run --resume <run> --max-usd 100
```

## The commands your agent uses

Your agent uses the commands under `teruji profile` to write and check your profile. You don't need to type them.

The first check, `teruji profile look`, can stop because of a service, such as Redis. If your app can run without that service, tell your agent to add `--without redis`.
