---
title: Get started
description: Let your coding agent prepare your project, find the broken promises with one command, and fix them.
---

Teruji makes your code keep its promises. Your docs promise how your app behaves. Teruji tests those promises on a copy of your app, and fixes what's broken. For example:

| Your docs say | What the app did | After the fix |
|---|---|---|
| Only its author and editors can see a draft. | Another user opens it and reads it all. | Everyone else gets "not found" instead. |

Each fix must pass the tests again before you see it, and then Teruji looks for new tests around it. [How it works](/docs/how-it-works)

Finding bugs is free and sends your code nowhere. Fixing them sends your code to Anthropic, with your own API key. Each fix is a commit on a separate branch. Your `main` stays as it is until you merge.

No project at hand? [Try it on our sample app](#try-it-on-our-sample-app).

## What you need

- An API backend with PostgreSQL, in git, with docs that say how it should behave. [What works today](/docs/limits#what-works-today)
- A Mac with [uv](https://docs.astral.sh/uv/), git and a running Docker. We've only tried Apple silicon with Colima, and not Linux yet.
- A coding agent, such as Claude Code.

## 1. Let your agent prepare your project

Open your project in your coding agent, and paste this:

```prompt
Write a Teruji profile for this project. Run `uvx --from git+https://github.com/terujihq/teruji teruji profile guide` and follow all of what it prints.
```

Your agent runs that command. It prints how to install Teruji and what to do next. Then your agent does these steps:

1. It checks that Teruji can test your project. If it can't, your agent tells you why and stops.
2. It writes down what your docs promise, with tests for each promise. This is your profile. It stays in `~/.teruji/<project>`, and your project doesn't change.
3. It runs the tests on a copy of your app.
4. Where your docs and your app disagree, it asks you which one is right. Where they agree, it doesn't ask, and nobody approves those promises before Teruji tests them.

If your docs are long, your agent takes only the parts where the most is at stake, and tells you which ones. If no page says how your app must behave, it asks you one question: "What must your app never get wrong?"

The questions come in one message, like this:

> Your docs and your app disagree in 9 places. These 5 matter most, and the others can wait until after the run. Reply in one line, such as "1A 2B 3A 4A 5B", or tell me what is right.
>
> 1. Someone opened another author's draft, and the app showed it. The docs say that only its author and editors can see a draft.\
>    A. The docs are right. Teruji reports a bug.\
>    B. The app is right. Anyone can see a draft, and Teruji tests that from now on.
> 2. …

If no test can show what choice B says, choice B is "Leave it open. Teruji does not test this." instead.

Your agent asks at most 5 questions, the most serious first. The others wait until after the first run. Until you answer them, Teruji doesn't test or fix those promises. If you answer none of the questions, your agent gives you no command.

A server error counts as a bug, so your agent doesn't ask you about it.

In one run on two parts of our sample app's docs, this took about 45 minutes. If your agent works in a sandbox, let it use the network, Docker, `~/.teruji` and `~/.cache/teruji`.

## 2. Find the bugs

At the end, your agent gives you a command like this one:

```sh
teruji run --pack ~/.teruji/my-api/pack --repo ~/code/my-api --no-fix
```

This command is free, needs no API key and sends your code nowhere. It tests your last commit. Commit your changes before you run it. If your terminal can't find `teruji`, open a new terminal window.

You get a report of the broken promises and the tests that failed. Teruji also saves it in `~/.teruji/<project>/runs/<run>/report.md`.

## 3. Fix them

Fixing needs an Anthropic API key and sends your code to Anthropic. There, Claude writes the fixes. [What is sent](/docs/limits#where-your-code-goes)

1. Save an Anthropic API key in `~/.config/teruji/anthropic-key`. A Claude subscription is not enough.
2. Run the same command without `--no-fix`. It stops at $50 or after 8 hours. To change the cost limit, add `--max-usd`, such as `--max-usd 5`.
3. Read the fixes in your project:

   ```sh
   git log -p main..stabilized
   ```

4. If you agree with them, merge them:

   ```sh
   git merge stabilized
   ```

Each fix is one commit on the branch `stabilized`. Your `main` stays as it is until you merge, and Teruji pushes nothing. If you squash the commits, delete the branch afterwards, or the next run stops.

## After a run

A run that fixes can also suggest new tests. This is the step [Discover](/docs/how-it-works#discover). Some questions can also wait for after the first run. To settle both, paste this in your agent, in your project:

```prompt
My Teruji profile is in ~/.teruji/my-api. Run `teruji profile guide`, and do the part "After a run".
```

Your agent shows you the suggested tests and the questions that waited, in one message. Answer the questions as before. For the tests, reply "all", "none" or the numbers of the ones you want.

## When something changes

If your code changed, commit it, and run the command again.

If your docs changed, commit them, and paste this in your agent, in your project:

```prompt
My Teruji profile is in ~/.teruji/my-api. Run `teruji profile guide`, and do the part "Update a profile".
```

## Try it on our sample app

```sh
uvx --from git+https://github.com/terujihq/teruji teruji try
```

This command copies a small blog API, plants a bug that lets anyone read a draft, and finds it. It takes a few minutes, costs nothing and needs no API key.

To see the fix too, save a key as in step 3, and add `--fix`. It stops at $2.
