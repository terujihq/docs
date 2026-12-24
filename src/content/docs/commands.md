---
title: Commands
description: What each Teruji command does, and the options that matter.
---

To see all options of a command, add `--help`.

## The commands you use

| Command | What it does |
|---|---|
| `teruji run` | Tests your app. With `--fix`, it also fixes what it can |
| `teruji pull-request` | Opens a pull request on GitHub with the fixes of a run. Shows you the text first, and asks |
| `teruji try` | Finds a planted bug in our sample app. With `--fix`, it also fixes the bug. Teruji stops that run when the cost it has counted reaches $2 |
| `teruji --version` | Prints your version of Teruji. Add it when you report a bug |

## Options of `teruji run`

| Option | What it does |
|---|---|
| `--profile <folder>` | Your profile |
| `--repo <folder>` | Your project |
| `--fix` | Also fixes what it can. Needs an API key, sends your code to [the model](/docs/limits#where-your-code-goes) and costs money |
| `--max-usd <dollars>` | Teruji stops the run when the cost it has counted reaches this. 50 if not given |
| `--max-hours <hours>` | Stops after this time. 8 if not given |

A run that stopped at a limit can continue. Give the folder of your runs with `--state`, before `run`. `<run>` is the name of the run's folder there. The new limit is for the whole run, including what it already spent:

```sh
teruji --state ~/.teruji/my-api/runs run --resume <run> --max-usd 100
```

## How a run ends

`teruji run` ends with one of these exit codes:

| Exit code | What it means |
|---|---|
| 0 | The run finished, and every test passed |
| 1 | A test failed, also if Teruji fixed the bug or the run did not finish |
| 2 | No test failed, but the run did not finish or could not start |

Ctrl-C ends a run with 130. Teruji prints the report so far, with the command that continues the run, and removes its containers.

## Open a pull request

If your project is on GitHub, Teruji can open a pull request with the fixes of a run. It needs [`gh`](https://cli.github.com), GitHub's own command, signed in with your login:

```sh
teruji --state ~/.teruji/my-api/runs pull-request <run>
```

The page of the run has this command, ready to copy. Teruji shows you the text first, and asks. After your yes, it pushes the fixes as a new branch and opens the pull request. It pushes nothing else.

With `--yes`, Teruji doesn't ask. Your agent should add `--yes` only after you have read the text and said yes. Teruji can't check that.

If your project is public, everyone can read the pull request at once, while your app still has the bug. If that is a risk, merge the fixes yourself and deploy them first.

## The commands your agent uses

Your agent uses the commands under `teruji profile` to write and check your profile. You don't need to type them.

One of them is useful before you start. It reads a project's files, and says in a few seconds whether it sees something that Teruji can't test yet. It changes nothing, and it doesn't start your app:

```sh
uvx --from git+https://github.com/terujihq/teruji teruji profile look ~/code/my-api
```

At the end it asks whether it sees your project right. You answer that later, when your agent asks you the same.

It can stop because of a service that your app uses, such as a cache. Then it prints the option to add if your app can run without that service.
