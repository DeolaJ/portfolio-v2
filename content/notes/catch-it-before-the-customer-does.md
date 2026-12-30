---
title: What should a no-code builder let you fix in one click?
subtitle: How I designed checks that help the person editing a Journey without getting in their way.
slug: catch-it-before-the-customer-does
publishedAt: '2026-11-21'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - APIs
  - No-Code
  - Product Engineering
  - Data Quality
  - Customer Empathy
imageLink: /notes/covers/catch-it-before-the-customer-does.webp
imageAlt: A mechanic uses a gauge to check the rim of a bicycle wheel.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Delete one question, and a rule three steps later is still waiting for the answer. Everything looks fine until a customer happens to take that route.

In epilot, energy suppliers build Journeys (step-by-step online services for their customers) in a no-code editor called Journey Builder. I worked on bringing checks into the builder, so the person editing could spot problems like this and fix them there.

## Write the message first

I find it easier to design a check once I've written the message I would want to receive. For the deleted question: “The rule on the next step still uses the heating question you removed. Choose another question or remove the rule.”

To say that, the check has to know what is missing and what still depends on it. The builder also needs somewhere to take you when you click. If someone can't tell what to change, a warning just gives them a new thing to worry about.

## One check, two doors

Journeys can be saved in the editor or through our API, the route other software uses. So we wrote each check once and ran it in both places. The same mistake gets the same answer, however it arrives.

I care about that kind of decision. A fix that only lives on one screen leaves every other route free to repeat the problem, and the next integration gets the benefit without knowing any of the history.

## What deserves a one-click fix?

If something points at a rule that no longer exists, we can explain exactly what removing that leftover will change. That's a good candidate for a button.

If two different routes through a Journey both lead to submit, I can't know which one the author meant to keep. Offering to “fix” that would be a confident way to delete someone's work.

I ended up separating three questions that looked like one at first:

1. Can we detect it?
2. Do we know enough to fix it?
3. Is it serious enough to stop someone saving?

## When we went too far

We first treated those two submit routes as a reason to block saving. A customer trying to edit an existing Journey ran into it. They had a working Journey and a perfectly good reason to save an unrelated change. We changed the block to a warning.

Another check turned out to be mostly noise. Colleagues who work directly with customers told us, and we removed it. The code did exactly what we asked. Knowing about the issue just didn't help anyone do anything.

So now, before proposing a check, I write three lines. What happens to the customer if the author leaves this alone? What can we safely change for them? Can they still save their work?

I wish I had written them out the first time.
