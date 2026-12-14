---
title: How we changed a rules engine while people were still using it
subtitle: The most useful part of our migration was being able to switch back after someone had edited a Journey.
slug: rules-without-regret
publishedAt: '2026-11-25'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Rollouts
  - Product Engineering
  - No-Code
  - Frontend Architecture
  - Customer Empathy
imageLink: /notes/covers/rules-without-regret.webp
imageAlt: Two railway tracks meet at a switch in green countryside.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Changing a question from “How do you heat your home?” to “What heating do you use?” ought to be an uneventful edit. In an older version of epilot Journeys, rules could refer to a block by its name and position. A simple rename gave us quite a bit of bookkeeping to do behind the scenes.

Those rules decide things people care about. Someone asking for a heat pump might see a different set of questions from someone registering a gas connection. A new rule editor would be a nice improvement for the person building that form. Changing where their existing customers ended up would be quite a surprise.

## The problem with switching back

A former teammate laid the foundation for a new engine that could run outside React and refer to blocks by ID. I led the rollout and the work of getting the editor and existing Journeys across. Being able to give the engine a rule and a set of answers in a unit test was already an improvement. The harder test involved two versions of the builder and one saved Journey.

Imagine we turn on the new engine for a team on Monday. They edit a rule and save it. On Tuesday they find a problem, so we turn the flag off. Can the old engine still read Monday's change? A feature flag is only half a rollback if the data has already moved on.

For a period, the builder read the old representation, converted it for the new engine, and wrote changes back in the old format. That gave us room to compare behaviour and expand the rollout gradually. It also meant holding back changes that couldn't survive that round trip. There was no point offering an operator the old format couldn't express while we were relying on it as our way back.

## The cases I would test again

I would start with an old Journey and duplicate a block that has a rule. Does the copy point to its own question or to the original one? Then I'd delete a question that another step reads, and go back and change an answer after a step has been skipped. These edits reveal assumptions that are hard to see in a test where the author creates the perfect rule on the first try.

Before migrating stored configurations we also looked through existing templates for references that no longer made sense. That gave us examples to work through with QA, including setups that had worked because the old engine was unusually forgiving.

If I were planning this again, I'd put “edit, save, switch back, reopen” near the top of the test plan. It takes one line to write down and tells me far more about a migration than switching a flag off on an untouched demo.
