---
# Contentful "notes" fields
title: 'Rules Without Regret: Rolling Out a New Logic Engine Under Live Journeys'
subtitle: 'How we swapped the logic engine under live journeys without a big-bang switch, and why bug counts stayed flat.'
slug: 'rules-without-regret'
tags: ['Rollouts', 'Product Engineering', 'No-Code', 'Frontend Architecture', 'Customer Empathy']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 7
series: 'Building Journeys'
readingTimeMinutes: 5
summary: "How we replaced the logic engine behind live journeys with staged, reversible rollouts and a transformation layer that kept the old engine available as a fallback. You'll learn why auditing real configurations comes before migrating them, how Hyrum's law turns bug fixes into breaking changes for some customers, and why bug numbers can look flat for a year during a migration before they finally drop."
metaDescription: "A rules engine migration under live customer journeys: staged, reversible rollouts, a transformation layer, Hyrum's law, and honest bug numbers."
primaryKeyword: 'rules engine migration'
keywords:
  [
    'rules engine migration',
    'migrating a rules engine without downtime',
    "hyrum's law example",
    'bug fix becomes breaking change',
    'staged rollout reversible',
    'transformation layer migration',
    'backward compatible config migration',
    'audit data before migration',
    'conditional logic in form builder',
    'and or conditions form logic',
    'rewrite vs refactor rules engine',
    'bug count after migration',
  ]
socialHashtags: ['frontend', 'productengineering', 'rollouts', 'softwareengineering']
audience: 'Engineers planning a migration or rewrite of logic that live customer configurations depend on.'
context: "Draws on leading the rollout of a new logic engine and editor for epilot Journeys, the no-code flows energy suppliers and grid operators put in front of their customers, while those journeys stayed live and kept taking orders. It matters because logics decide which steps and blocks end customers see and are written by non-engineers, so the migration had to be staged, reversible and careful about behavior customers already relied on. The foundation came from a former teammate's engine and RFC; this note is about the rollout and the editor."
canonicalUrl: 'https://deolaj.com/notes/rules-without-regret'
crossPost:
  - platform: 'dev.to'
    why: 'Practical migration playbook with code, aimed at engineers rewriting core logic.'
  - platform: 'Medium'
    why: "Hyrum's law and reversible rollouts fit engineering leadership publications."
  - platform: 'LinkedIn Article'
    why: 'The honest bug numbers and the trust angle resonate with engineering and product leads.'
relatedNotes: ['never-key-on-a-label', 'catch-it-before-the-customer-does', 'leaving-the-iframe']
reviewChecklist:
  - "Confirm the RFC credit: the draft credits a former teammate (listed as author of the logics RFC and the first rollout status page) with the engine's foundation and describes my role as leading the rollout and the editor work. Adjust if I co-wrote the RFC."
  - "Confirm the bug-report comparison: the autumn 2026 vs. 2025 windows, the 'about 70% lower' figure and the 'flat over the whole year' framing."
  - "Confirm it's fine to describe the ERP partner and grid operator use cases at this level of detail."
  - "Make sure both code snippets, which are invented and simplified, don't read like our real schema."
---

Nobody thinks about a rules engine until it gets a rule wrong. Then it's the only thing anyone wants to talk about. Over the past year I led the rollout of a new logic engine and editor for journeys at epilot, while those journeys stayed live and kept taking orders. This post covers why we replaced something that mostly worked, how we moved without a big-bang switch, and why our bug numbers looked flat for a year before they finally didn't.

## What logics actually do

**Journeys** are the guided flows energy suppliers and grid operators put in front of their customers: pick a tariff, register a solar installation, submit a meter reading. **Logics** are the rules inside them. They decide which step comes next, which branch a customer takes and which blocks show up at all.

And they're written by people who aren't engineers. A sales ops lead, a project manager at a utility, a partner building a reusable template. If a rule misfires, they can't open the browser console to find out why. They just hear that a customer got stuck.

That's the bar. Not "is the engine correct?" but "does it do what the person who wrote the rule _thinks_ it does?"

## Why replace something that mostly worked?

The old engine had served us for years, but it was showing its age. Conditions were stored as strings with their own little syntax, and they pointed at blocks by step and block name. Rename a block and every rule that mentioned it needed patching. The evaluation lived inside React hooks, so testing it in isolation was painful, and it occasionally rewrote the journey's configuration to cover edge cases.

Here's roughly the difference (simplified, not our real format):

```js
// Before: a string with its own syntax, pointing at a block by name
"$$Step 2/Heating type$$::=::%%heat pump%%"

// After: structured data, pointing at blocks by id
{
  all: [
    { block: "b_42", operator: "equals", value: "heat_pump" },
    { block: "b_57", operator: "greaterThan", value: 10 }
  ],
  action: { type: "showBlock", target: "b_61" }
}
```

A former teammate laid the foundation: a plain engine outside React, easy to unit test, with rules that reference blocks by id. The RFC (request for comments) for more powerful logics set the direction. But the new syntax isn't the point. It's everything the old one was blocking: AND/OR conditions, comparisons on numbers and dates, rules that look inside nested blocks.

## The rollout was the product

You can't flip a switch on rules that live journeys depend on. So we rolled out in stages: our own internal organizations first, then a small share of traffic from lower-risk customers, then larger customers, then everyone. Every stage could be reversed.

The piece I'd recommend to anyone doing this is a **transformation layer**. For a long time, the Journey Builder converted old rules into the new shape when it loaded, worked with them in that shape, and saved them back in the old format. Sounds wasteful, right? It meant we could fall back to the old engine at any point without worrying about rules it couldn't read.

Only once that had become boring did we migrate rules at rest. Before we did, I ran audit scripts over existing blueprints, our reusable journey setups, looking for rules that wouldn't survive the trip: references to blocks that no longer existed, conditions on steps that get skipped, setups that only worked thanks to a quirk.

The builder needed attention too. Duplicate a block, and its rules have to come along. Delete one, and anything pointing at it has to be cleaned up. The old engine got away with some of this by accident. The new one is stricter, so the builder had to handle those **side effects** on purpose.

## When a bug fix feels like a regression

This is the part nobody puts in the RFC. The new engine fixed bugs that had been around for years. Some customers had built journeys that worked _because_ of those bugs.

There's a name for this. **Hyrum's law** says that with enough users, every observable behavior of your system will be depended on by somebody. From their side, a fix that changes what their journey does is a breaking change. They're not wrong.

So a few customers were understandably wary of touching logics that already worked, even to get features they'd asked for. What helped was being specific about what changed and why, offering to review a setup together, and not pushing anyone to rework a journey that was doing its job.

## What it unlocked

Once the engine was stable, the editor could finally catch up. We shipped a new Logics drawer for editing rules in one place, a **map view** that shows how logics connect (on a long journey, "where does this customer end up?" is a real question), numeric operators for number parameters, and runtime variables.

Two examples I like. An ERP (enterprise resource planning) partner's blueprints could finally change installment amounts based on what the customer entered, something they'd been working around. And grid operators got proper multi-condition rules instead of chaining single conditions and hoping they lined up.

## The numbers, honestly

In autumn 2026, logic-related bug reports were about 70% lower than in the same weeks of 2025. I'm happy about that. I'm also careful with it, because over the whole year the count was flat.

Flat looks disappointing until you look at _when_ the bugs arrived. The rollout itself surfaced a lot of them early: mostly old problems the stricter engine exposed, plus some we introduced ourselves. Release testing sessions with our QA (quality assurance) engineers caught release-relevant issues before customers ever saw them.

A migration front-loads the pain. That's kind of the deal.

## What I'd tell myself at the start

- **Treat current behavior as the spec**, including the weird parts. Then decide which weird parts to keep.
- **Build the way back before the way forward.** The fallback is what lets you move quickly.
- **Audit the data before you migrate it.** Real configurations are more creative than any test fixture.
- **Bring QA in early**, not as a gate at the end but as the people who know where journeys break.

Rewriting a rules engine turned out to be mostly not about rules. It was about keeping the trust of the people who write them, one boring, reversible step at a time.

_Have you ever shipped a fix that someone experienced as a breaking change? How did you handle it?_
