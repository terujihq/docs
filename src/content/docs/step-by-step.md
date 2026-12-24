---
title: Step by step
description: What your agent does and asks you, what happens in a run, and what to do when something changes.
---

## What your agent does

The prompt in [Get started](/docs/) tells your agent to run one command. It prints how to install Teruji and what to do next. You can [read that text](https://github.com/terujihq/teruji/blob/main/skills/teruji-profile/SKILL.md) first.

| Your agent | You |
|---|---|
| Says what Teruji sees in your project, such as an API backend in Python with PostgreSQL | Say whether that is right |
| Writes promises from your docs into your profile, with tests for each one | Nothing |
| Writes down how your app starts, and runs the tests on a copy of your app | Nothing |
| Shows where your docs and your app disagree | Say which one is right |
| Gives you the command that finds the bugs | Run it |

The guide tells your agent to change nothing in your project. If Teruji can't test your project yet, your agent tells you why and stops.

We timed this once: for two parts of our sample app's docs, the agent needed about 45 minutes. If your agent stops on the way, tell it in the same chat to go on. It doesn't start again from the beginning.

Good to know:

- A first profile holds about 20 promises. If your docs have more, your agent takes the parts where the most is at stake, and tells you which ones. You can ask it to add more later.
- If no page says how your app must behave, your agent asks you one question: "What must your app never get wrong?"
- Where your docs and your app agree, your agent doesn't ask. So read those promises yourself before you trust them. They are in `~/.teruji/<project>/promises`.
- Your app runs from your project's Dockerfile. If there is none, or if it needs files that aren't in the repository, your agent writes one into your profile.
- If your agent works in a sandbox, let it use the network, Docker, `~/.teruji`, `~/.cache/teruji` and `~/.local/share/teruji`.

## What it asks you

The questions come in one message, like this:

> Your docs and your app disagree in 9 places. These 5 matter most, and the others can wait until after the run. Reply in one line, such as "1A 2B 3A 4A 5B", or tell me what is right.
>
> 1. Someone opened another author's draft, and the app showed it. The docs say that only its author and editors can see a draft.\
>    A. The docs are right. Teruji reports a bug.\
>    B. The app is right. Anyone can see a draft, and Teruji tests that from now on.
> 2. …

Your agent asks at most 5 questions about places where your docs and your app disagree, the most serious first. The others wait until after the first run. Until you answer them, Teruji doesn't test or fix those promises. If you answer none of the questions, your agent gives you no command.

If you answer that the app is right, your docs are out of date there. Your answer is kept in your profile, so correct the docs yourself.

A server error counts as a bug, and so does a request that your app doesn't answer within 30 seconds. A refused request that still changes data counts too, unless your app does that on purpose, such as counting failed logins. Your agent doesn't ask you about any of these.

## What is in your profile

Your profile is a folder of plain files in `~/.teruji/<project>`, outside your project. You can read all of it:

| File or folder | What it holds |
|---|---|
| `promises` | One file for each promise, with its sentence, its tests and its hidden tests |
| `app.yaml` | What your project is, which docs count, and how your app starts: the commands that migrate and seed an empty database, its environment variables and the logins of the test users |
| `Dockerfile` | Only if your project has none, or one that can't start your app in the tests. Your agent writes it |
| `openapi.yml` | Only if your project has none. Your agent writes it |
| `repo.md` | What your app does, in a few words |
| `answers.json`, `later.json` | Your answers, and the questions that wait until after the first run |
| `pack` | The same promises and tests in the form that Teruji runs. Teruji writes it, so change nothing in it |

## When you run it

`teruji run` tests your last commit, so commit your changes first. If your terminal can't find `teruji`, open a new terminal window.

At its start, the command prints an address. Open it in your browser to follow the run. At the end, you get a report like this one. It is from our sample app, and shortened:

```text
2 promises are broken. 5 tests failed. This run only looked for bugs, so nothing was fixed.
One mistake in the code can make several tests fail.

## Not fixed: Only its author and editors can see a draft. For anyone else, every request about it returns 404.

From docs/api.md (draft-private). 4 tests failed.

- draft-private--another-user: status should be 404, but is 200
- draft-private--comments: status should be 404, but is 200
- draft-private--comment: status should be 404, but is 409
- draft-private--update: status should be 404, but is 403

## Not fixed: An editor is a user with the editor role. The role cannot be gained through the API.

From docs/api.md (editor-role). 1 test failed.

- editor-role--update: status should be 404, but is 200
```

Teruji also saves the report in `~/.teruji/<project>/runs/<run>/`, as `report.html` and `report.md`. A run that only looked for bugs ends with the command that also fixes them, ready to copy.

To fix them, Teruji reads your API key from the file `~/.config/teruji/anthropic-key`. Save only the key in it.

Each fix is one commit on the branch `stabilized`. The fixed app passed the tests, and also extra tests that [the model](/docs/limits#where-your-code-goes) didn't see when it wrote the fix. Your `main` stays as it is until you merge, and nothing is pushed unless you ask for it.

The next run doesn't start if `stabilized` has fixes that aren't in the commit you test. So merge the branch first, or delete it if you squashed its commits or don't want them.

## After a run

When a run has fixed a bug, the model also suggests [new tests around that fix](/docs/how-it-works#discover). Some questions can also wait for after the first run. To settle both, paste this in your agent, in your project. Write your project's name in place of `my-api`:

```prompt
My Teruji profile is in ~/.teruji/my-api. Run `teruji profile guide`, and do the part "After a run".
```

Your agent shows you the suggested tests and the questions that waited, in one message. Answer the questions as before. For the tests, reply "all", "none" or the numbers of the ones you want.

## When something changes

If your code changed, commit it, and run the command again.

If your docs changed, commit them. If you changed a file in your profile, a new run doesn't start until your agent has checked it. In both cases, paste this in your agent, in your project. Write your project's name in place of `my-api`:

```prompt
My Teruji profile is in ~/.teruji/my-api. Run `teruji profile guide`, and do the part "Update a profile".
```
