---
title: How I work with AI coding agents
subtitle: What I give an agent before I ask it to write anything.
slug: pair-programming-with-agents
publishedAt: '2026-11-19'
author: Adeola Adeyemo
series: How I Work
tags:
  - AI
  - Product Engineering
  - Developer Experience
  - Engineering Culture
imageLink: /notes/covers/pair-programming-with-agents.webp
imageAlt: Blue and graphite pencils meet over a drawing on tracing paper.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

A small styling question taught me what to give an AI before asking it to write code.

I use Claude Code for a good part of my engineering work at epilot. One of my favourite examples is a stream of small requests about how Journeys (our customers' step-by-step online services) look. “Can we make this button green?”

A colleague built the first version of an AI skill to answer them, and I rebuilt it for the second. A skill is a set of instructions and reference material the AI loads for one kind of task.

## The questions before the answer

We taught it the questions I would ask. Which design are you on? Is there custom styling already? Do you want your whole brand colour changed, or just this one button?

Both can be what someone means by “make it green”. Faster answers don't help choose between them.

We also gave it a real example Journey to inspect, so it could look at the actual page instead of guessing. And it's allowed to say that something isn't supported. That answer is valuable. If the only acceptable reply is code, we have more or less asked it to make something up.

As I wrote in [the longer post](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa): the magic isn't the model, it's the framing.

## How I work with an agent

In unfamiliar code, I first ask it to trace how a setting travels from the screen where someone changes it to the place it takes effect. Then I read those files myself. I usually end up with a better question.

For a bug I've reproduced, I give it the steps and ask for a failing test before any fix. If the test passes on the broken version, it isn't testing the bug.

When the change arrives, I try something that wasn't in my example. The agent had my case in front of it. The person using the product will have their own.

I also keep changes small enough to review. Generating edits across five packages is quick. Understanding and explaining them still takes an afternoon.

## Keeping a person at the end

I use agents to gather tickets and documents before design discussions too, and I check the source of any number I plan to share. An agent handed a chart with missing data can write a perfectly convincing explanation for something that never happened.

If the only explanation I have for a change is the one the agent gave me, I have more reading to do.

I still enjoy writing code by hand. What I value most about this way of working is that colleagues can now answer some questions without waiting for me. I count that, not lines written.
