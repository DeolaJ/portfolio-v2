---
title: How I work with a coding agent
subtitle: The CSS question that taught me what to give an agent before asking it to write code.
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

Give a coding agent a screenshot and ask it to make a button green. It can write perfectly reasonable CSS for a class that doesn't exist. A human reading the answer might even approve it. It's only when you put it into the product that you discover the button has absolutely no interest in becoming green.

Custom styling in epilot Journeys is a good example of how I use these tools now. We have documented class names, design variables and different versions of the Journey design. A colleague in Customer Success knows what appearance the customer wants. I know which parts of the component we support styling. A useful assistant needs access to that second bit of knowledge.

## The questions before the CSS

A colleague built the first version of a skill for writing Journey CSS. I worked on the next version. Part of the improvement was asking fairly ordinary questions up front. Which design is this for? Is there CSS in place already? Should the new styles sit alongside it? If someone sends a brand reference, which part do they actually want to reproduce?

Take the green button again. If the primary colour is already a design setting, changing the setting is easier for the customer to maintain. If only one button needs a different treatment, a global rule could change every step. Both are plausible interpretations of “make this button green”. Faster generation wouldn't help me choose between them.

We gave the agent the references we use ourselves and a way to check its output against maintained selectors. I wrote about the practical setup in [our epilot engineering post](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa).

## What I keep for myself

I use a similar approach when I'm working in unfamiliar code. I'll ask an agent to follow the path from a setting in the builder to the component that reads it. Then I'll open those files. Seeing the path saves me time, and reading it usually gives me a better next question than asking for the implementation straight away.

When a patch is ready, I like to try one thing outside the example I gave it. For CSS, that could be tabbing to the button or trying the customer's existing theme. For a saved configuration, it could be opening something created by the previous version. The agent had my example in front of it. The person using the product will have their own.

I still enjoy writing code by hand. What I particularly appreciate about working this way is that colleagues can now answer some questions without waiting for me to fit a small CSS request between two larger jobs. That's a better measure of the tool's value to me than counting how many lines it wrote.
