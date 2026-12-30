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
  - Architecture
  - Customer Empathy
imageLink: /notes/covers/rules-without-regret.webp
imageAlt: Two railway tracks meet at a switch in green countryside.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Renaming a question should be boring. “How do you heat your home?” becomes “What heating do you use?”, you hit save, you move on.

In an older version of epilot Journeys, our step-by-step online services for energy suppliers, it wasn't that simple. Each Journey has rules that decide what you see next. Someone asking about a heat pump gets different questions from someone registering a gas connection. Those rules could point at a question by its name and position, so a tiny rename meant bookkeeping behind the scenes.

A former teammate laid the foundation for a new rules engine that pointed at permanent IDs instead. It could also be tested on its own: give it a rule and some answers, and see what it shows. I'm a Senior Product Engineer at epilot, and I led the rollout, which meant getting the editor and the existing Journeys across.

## The part I cared about most was the way back

Picture this. We switch a team to the new engine on Monday. They edit a rule and save it. On Tuesday something looks off, so we switch them back. Can the old engine still read Monday's change?

A feature flag, the on and off switch for a new feature, is only half a rollback if the saved data has already moved on.

So for a while, the builder read the old format, converted it for the new engine and saved changes back in the old one. If someone changed “gas” to “heat pump” on the new engine, switching back had to show “heat pump” in the old editor.

The catch was that we had to hold back anything the old format couldn't store, including new kinds of comparison. Being able to switch back was worth that. It let us roll out gradually, starting with our own setups, and compare behaviour as we went.

## Then there were the quirks

Before moving saved rules across, I ran scripts over our blueprints, the ready-made Journeys people copy to start their own. I was looking for things like rules that pointed at something deleted. It gave our testers real setups to try, including ones I would never have thought to invent.

The uncomfortable bit: a rule can be technically wrong and still do something a customer relies on. Fix it, and their Journey changes overnight without them touching it.

So we wrote down two things separately. What does the Journey do with this answer today? What do we think the rule was meant to do? The first is an observation. The second sometimes needed the person who wrote it.

## What we got for it

Rules could now compare numbers and combine answers directly. We could show how rules connect on a map and give authors one place to work on them.

The part I still appreciate is smaller. When a household lands on the wrong step, a teammate can take that one rule, try the same answers and see which part matched.

If you're planning a change like this, put one test in the plan from day one: edit with the new system, save, switch back and look for your edit. Build the way back before the way forward.
