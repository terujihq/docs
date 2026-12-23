---
title: How it works
description: What a promise is, and the four steps from a broken promise to a proven fix.
---

## A promise

A promise is one thing that your docs say and that a request to your app can show. For example:

> Only its author and editors can see a draft.

One test for it lets Alice write a draft and Bob open it. Bob must get "not found". If Bob can read the draft, the promise is broken.

Every promise has its sentence from your docs, word for word, at least one test and at least two hidden tests. All of them together are your profile. Your coding agent writes it, and Teruji checks it.

Nobody approves the promises on which your docs and your app agree before Teruji tests them. You can read them in `~/.teruji/<project>/promises`.

## Test

Every test gets a new copy of your app, with a new database. The test sends requests and checks the answers. A test that fails runs again, to show whether it always fails or only sometimes.

## Fix

Claude, a model from Anthropic, gets the broken promise, what went wrong and a copy of your code. It can change only the folders with your app's code. It can also say that the promise looks wrong. Then your code stays as it is, and you decide.

## Revalidate

Plain code decides whether a fix passes:

1. The broken test fails on the old code.
2. The broken test passes on the new code, several times in a row.
3. Every test that passed before passes again.
4. The hidden tests of that promise pass.

Then a second Claude session reviews the fix. It can stop the fix, but it can't let a failed one through. [How a fix is proven](https://github.com/terujihq/teruji/blob/main/docs/proof.md)

When no more fixes are left to try, every hidden test runs on the final code. A hidden test that fails now is a new bug.

## Discover

A fix can sit next to cases that no test covers. When the fixes are done, another Claude session looks for them around each fix, and suggests up to 5 new tests for each. Plain code tries each one. You choose which ones join, and the next run uses them.

## Why some tests are hidden

Whoever knows every test can write code that passes those tests and nothing else. So the Claude session that writes a fix never sees the hidden tests. If a fix fails one, that session isn't told, and Teruji drops the fix.

Your own agent wrote the hidden tests, so it knows them. To fix a bug with your agent instead of Teruji, start a new session.
