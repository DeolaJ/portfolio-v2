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

The old engine stored conditions as strings and evaluated them in React hooks. To investigate something as small as moving the heating question, I had to bring up quite a bit of the form. What I wanted to do was give the engine a rule and a set of answers, then see which block it chose to show. That's a much smaller thing to test.

Here's a sketch of the change in representation. The first condition uses a name and a position. The newer example can use stable IDs and combine conditions explicitly. The example is shortened to show the difference.

```js
// Before: a string with its own syntax, pointing at a block by name
const legacyCondition = '$$Step 2/Heating type$$::=::%%heat pump%%';

// After: structured data, now also expressing a second condition
const rule = {
  all: [
    { block: 'b_42', operator: 'equals', value: 'heat_pump' },
    { block: 'b_57', operator: 'greaterThan', value: 10 },
  ],
  action: { type: 'showBlock', target: 'b_61' },
};
```

## The problem with switching back

A former teammate laid the foundation for a new engine that could run outside React and refer to blocks by ID. I led the rollout and the work of getting the editor and existing Journeys across. Being able to give the engine a rule and a set of answers in a unit test was already an improvement. The harder test involved two versions of the builder and one saved Journey.

Imagine we turn on the new engine for a team on Monday. They edit a rule and save it. On Tuesday they find a problem, so we turn the flag off. Can the old engine still read Monday's change? A feature flag is only half a rollback if the data has already moved on.

For a period, the builder read the old representation, converted it for the new engine, and wrote changes back in the old format. That gave us room to compare behaviour and expand the rollout gradually. It also meant holding back changes that couldn't survive that round trip. There was no point offering a new comparison the old format couldn't save while we were relying on it as our way back.

A small example made the round trip easier to discuss. Suppose a team opens a Journey created in the old editor and changes the value “gas” to “heat pump”. With the new flag on, we'd evaluate the rule using the structured representation. When the author saved it, the value in the old representation still needed to reflect their edit. Switching back should show the new answer in the old editor. A fallback that silently restored yesterday's answer would be almost as worrying as one that failed to load.

We started with internal configurations, then widened the rollout as we got more examples of how existing Journeys behaved. That sequence gave QA time to try edits as well as submissions. I wanted evidence about the bit we were about to expose next. A brand-new Journey with a single condition tells me very little about a template someone has been duplicating and adapting for years.

## Auditing existing Journeys

Duplicating a question shows why the builder needed work too. Some rules on a copy should point to the new question. Other rules elsewhere in the Journey should keep pointing to the original. Deleting a question has a different consequence again. We had to account for those references when the author made the edit, otherwise a rule could look fine right up until somebody took the affected route.

Before we migrated the saved rules, I ran scripts over our blueprints, the templates people use to start new Journeys. I was looking for things like rules that still referred to a deleted block or relied on a step that could be skipped. That gave QA actual configurations to try against both engines, including combinations I'd never have thought to write as a test fixture.

There was another uncomfortable category in that audit. A rule could be technically wrong and still produce a result a customer depended on. If the old engine quietly ignored a missing question, an author might have built the next step around the route that happened to run. Fixing the evaluation could now send households somewhere new. From the author's perspective their form changed overnight and they didn't touch it.

I try to take one of those configurations and write down two things separately. What does the current form do with a particular answer? What do we think the rule is meant to do? The first is an observation. The second sometimes needs the author's input. That distinction helped us decide which fixes belonged in the migration, which configurations needed attention first and what to tell the people supporting a rollout.

## What the new representation bought us

A builder can offer sensible comparisons for a number once it knows both the type and the operator. Someone working on a grid-connection form can express a combination of answers instead of chaining a string of intermediate conditions and remembering which order they're evaluated in. We could also show relationships in a map and give authors a drawer for working on rules together. Those editor changes were easier to justify once we could trust how existing rules behaved.

A benefit I still appreciate is being able to lift one condition out of a long Journey and put a set of answers beside it in a unit test. A teammate investigating why a household reached the wrong step can now see which part of the condition matched. They can also keep that example around for the person who changes the operator next.

If you're running a similar migration, there's one sequence I'd put in the test plan from the beginning. Make an edit with the new engine, save it, switch back and open the result in the old editor. Look for the edit you just made. That was the question our rollback plan actually needed to answer.
