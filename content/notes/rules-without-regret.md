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

Renaming a question should be boring. “How do you heat your home?” becomes “What heating do you use?”, you hit save, you move on.

In an older version of epilot Journeys it wasn't that simple. Rules could point to a block by its name and position, so a tiny rename meant bookkeeping behind the scenes. And those rules matter. They decide whether someone asking for a heat pump sees different questions from someone registering a gas connection.

The old engine stored conditions as strings and evaluated them in React hooks. To check something as small as moving the heating question, I had to bring up a big part of the form. What I wanted was to hand the engine a rule and some answers, then see which block it showed.

A former teammate laid the foundation for exactly that: a new engine that ran outside React and referred to blocks by ID. I'm a Senior Product Engineer at epilot, and I led the rollout, which meant getting the editor and existing Journeys across.

## The part I cared about most was the way back

Picture this. We turn the new engine on for a team on Monday. They edit a rule and save it. On Tuesday something looks off, so we turn the flag off. Can the old engine still read Monday's change?

A feature flag is only half a rollback if the data has already moved on.

So for a while, the builder read the old format, converted it for the new engine and saved changes back in the old one. If someone changed “gas” to “heat pump” with the flag on, switching back had to show “heat pump” in the old editor.

The catch was that we had to hold back anything the old format couldn't express, including new comparisons. Being able to switch back was worth that. It gave us room to compare behaviour and roll out gradually, starting with internal setups. QA got time to try edits as well as submissions.

## Then there were the quirks

Before migrating saved rules, I ran scripts over our blueprints, the templates people use to start new Journeys. I was looking for things like rules pointing at a deleted block or relying on a step that could be skipped. QA got real setups to test against both engines, including combinations I'd never have thought to write.

The uncomfortable bit: a rule can be technically wrong and still do something a customer relies on. Fix it, and their form changes overnight without them touching it.

So we wrote down two things separately. What does the form do with this answer today? What do we think the rule was meant to do? The first is an observation. The second sometimes needed the author.

## What we got for it

Rules could now compare numbers and combine answers directly, instead of chaining intermediate conditions and hoping you remembered the order. We could show how rules connect in a map and give authors a drawer for working on them together.

The part I still appreciate is smaller. You can lift one condition out of a long Journey and put a set of answers next to it in a unit test. When a household lands on the wrong step, a teammate can see which part of the condition matched.

So if you're planning a migration like this, put one sequence in the test plan from day one. Edit with the new engine, save, switch back and look for your edit in the old editor. Build the way back before the way forward.
