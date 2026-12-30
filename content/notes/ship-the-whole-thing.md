---
title: How I decide a feature is done
subtitle: Nine habits I picked up building, releasing and supporting features at epilot.
slug: ship-the-whole-thing
publishedAt: '2026-11-14'
author: Adeola Adeyemo
series: How I Work
tags:
  - Product Engineering
  - Engineering Culture
  - Career
  - Rollouts
  - Writing
imageLink: /notes/covers/ship-the-whole-thing.webp
imageAlt: A craftsperson inspects the joints underneath a wooden chair.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I once helped ship a check that was so good at spotting a problem that someone couldn't save their work 😅

The check was for epilot Journeys, the step-by-step online services energy suppliers build for their customers. It noticed something risky in a customer's live Journey and blocked saving. We couldn't know how they wanted it fixed. We changed it to a warning.

The code had done exactly what we asked. I had asked the wrong question. So when I decide whether something is done, I think about that customer. Here are nine habits I use.

## Follow the feature across teams

When we added sign-in partway through a Journey, the interesting decisions sat between my team handling Journey embeds and the team responsible for the end customer portal. I wrote down one person's trip through both and asked each to check their part.

## Write down the next action

I finish the sentence “Once this ships, someone can…” “See a list of issues” is easy to write. “Find the missing field, fix it and carry on” is much better to build.

## Fix it everywhere it can happen

If something can be saved in our editor or through our API, a fix on one screen is only half a fix.

## Keep the original request

A handful of different styling questions can be the same request in disguise. Spot it, and you can turn it into a setting people change themselves.

## Check what produced the number

A chart moving the way I hoped is the one I most want to check. If something has quietly stopped reporting, the people behind it still deserve to be counted.

## Give yourself a way back

New setups are lovely to test because everything is where you put it five minutes ago. Old ones have history. Open one, use the new feature, switch it off and check the old version can still read the work.

## Go back to the colleague who raised it

For Customer Success, one paragraph is often enough: when will a customer see this, and what should they do? I try the steps as I write them.

## Make a mistake on purpose

Get something wrong using only a keyboard. Does the message tell you what to change? Can you get back to it?

## Use the agent, then read the change

An AI coding agent can trace a path through an unfamiliar service or draft a test. I still try a case I never mentioned. It's a good way to find out whether I understand the change well enough to put my name on it.

The question I come back to is ordinary. Can the person who asked for this now do what they came to do?
