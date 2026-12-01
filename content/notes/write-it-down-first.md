---
# Contentful "notes" fields
title: 'Write It Down First: How I Use RFCs as a Product Engineer'
subtitle: 'Why I write an RFC before I write code, the skeleton most of mine follow and the smaller documents around them.'
slug: 'write-it-down-first'
tags: ['Writing', 'Product Engineering', 'Engineering Culture']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 8
series: 'How I Work'
readingTimeMinutes: 5
summary: "Why writing an RFC before coding catches well-built answers to the wrong question while changing your mind is still cheap. You'll get the skeleton most of my RFCs follow, a rule of thumb for how much to write, why a shelved RFC still pays off, and the testing runbooks and release one-pagers that sit next to them."
metaDescription: 'Learn how to write an RFC as a product engineer: open with a real scenario, follow a simple skeleton, right-size it, and keep shelved ideas for later.'
primaryKeyword: 'how to write an RFC'
keywords:
  [
    'how to write an rfc',
    'rfc template for product engineers',
    'engineering rfc structure',
    'writing a design doc before coding',
    'request for comments in software teams',
    'mini rfc for small decisions',
    'considered alternatives in a design doc',
    'testing runbook for qa handover',
    'release one-pager for customer success',
    'writing as a product engineer',
  ]
socialHashtags: ['rfc', 'productengineering', 'softwareengineering', 'writing']
audience: 'Engineers, especially product engineers, who want to settle decisions earlier and argue about the right things.'
context: 'Draws on more than ten RFCs the author has written since 2024 on the Journeys team at epilot, plus the testing runbooks and release one-pagers that grew up around them. It shows product judgment in practice: deciding in writing before code, shelving a disproportionate AI-for-CSS proposal and reusing its thinking later in a much lighter solution.'
canonicalUrl: 'https://deolaj.com/notes/write-it-down-first'
crossPost:
  - platform: 'dev.to'
    why: "RFC and engineering-process posts do well there, and it matches the post's own tags."
  - platform: 'LinkedIn Article'
    why: 'Shows how I work to engineering and product leads; post a short version with a link.'
  - platform: 'Medium'
    why: 'Reaches engineering-culture readers who follow writing and process topics.'
relatedNotes:
  [
    'your-escape-hatch-is-a-roadmap',
    'two-design-systems-one-design-language',
    'ship-the-whole-thing',
  ]
reviewChecklist:
  - 'Confirm the count of more than ten RFCs since 2024, and that every RFC named here is fine to mention publicly.'
  - "Confirm it's fine to say publicly that the AI assistant for custom CSS RFC was shelved, and why."
  - 'Confirm the Attention Center scenarios are generic enough for a public post.'
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Most of the bad features I've seen weren't badly built. They were well-built answers to the wrong question. Writing an RFC (Request for Comments) is how I try to catch that early, while changing my mind still costs a few paragraphs instead of a few sprints. I've written more than ten of them since 2024 as a product engineer on the Journeys team at epilot. This post covers why I keep writing them, the skeleton most of mine follow, and the smaller documents that grew up around them.

## Why write it down at all?

Writing takes time, and it can feel slow when the editor is right there. I get it. Some of my favorite ideas showed up while my hands were already on the keyboard.

But code is the most expensive place to find out people disagree with you. Once there's a branch, a demo and a few days of effort behind an idea, everyone (me included) gets quietly attached to it. A document is cheap to change and cheap to throw away.

There's a second reason, and it's the one that matters most to me. An RFC forces me to explain the problem to someone who doesn't share my context. If I can't do that in plain language, I don't understand it yet.

The document isn't the point. It's the thinking it forces, and the conversation it starts.

## Start with a scenario, not a solution

My weakest drafts open with the solution. My best ones open with something that actually happened.

When I wrote the RFC for a Journey Builder Attention Center, the background didn't start with a panel design. It started with the quiet ways journeys break. Journeys are configured by people who aren't engineers, and some mistakes make no noise at all. A field is still marked required, but no block shows it anymore. A logic rule reads a parameter that someone deleted for an unrelated reason. The builder already had enough information to spot these. The people configuring journeys just never saw it.

Once a reader has that picture, the proposal almost writes itself. More importantly, if they disagree, they disagree about the right thing: whether the problem is worth solving, not which shade of yellow a warning should be.

I also try to explain the trade-off before the solution. What does doing nothing cost? What would we give up by doing this instead of something else? Readers trust a proposal more when they can see it's been weighed against something.

## The skeleton I keep coming back to

Not every RFC needs every section, but most of mine end up looking something like this:

- **TL;DR.** Two or three sentences a busy reader can stop after.
- **The problem today.** Concrete scenarios, ideally from real bug reports or customer requests.
- **Why it happens.** The root cause, not just the symptoms.
- **The proposal.** What we'd build and the principles behind it.
- **What changes for customers.** In their words, not ours.
- **Considered alternatives.** Including "do nothing", taken seriously.
- **Risks and open questions.** The things I'm least sure about, said out loud.
- **Rollout.** Feature flags, migration, who gets it first.
- **Details for engineers.** At the end, on purpose.
- **FAQs.** Added as the questions come in.

Two parts of this structure do a lot of quiet work. The TL;DR (too long; didn't read) at the top respects the reader who only has two minutes. And keeping engineering detail at the end means product managers, designers and Customer Success can read the parts they care about and stop, without feeling like the document wasn't written for them.

## Right-size it

Not every decision deserves a long document. Mine range from big, structural ones, like Journey Builder state management or replacing five journey layout types with one grid, to proposals whose whole purpose is to validate a direction before we invest more: here's the idea, here's a proof of concept, here's my hypothesis, tell me if I'm wrong.

For small decisions, I write a mini-RFC. A page, often less: what we're deciding, the options, what I'd pick and why. It doesn't take long, and it saves the same discussion from happening over and over in different threads.

My rule of thumb is simple. The more people a decision affects, and the harder it is to undo, the more it deserves to be written down properly.

## Shelved isn't wasted

In 2025 I wrote an RFC for an AI assistant that would help people write custom CSS for their journeys. Custom CSS had just given customers a lot of design freedom, and a steep learning curve to go with it. The proposal was thorough. It was also, once we looked at it honestly, disproportionate: a lot of new moving parts for a problem that didn't need them yet. We shelved it.

That could have been the end. It wasn't. The need didn't go away, and we later met it with something much lighter: an AI skill that gives a coding agent the right docs, design tokens and class names. The background, example cases and risks from the shelved RFC made that skill far easier to build, because the thinking was already done.

A shelved RFC isn't a failure. It's a cheap no, with the reasoning saved for later.

## The siblings: runbooks and one-pagers

Over time, two other kinds of documents started showing up next to my RFCs. Same muscle, different readers.

- **Testing runbooks** are for QA (quality assurance). They describe the feature goal, how to test it step by step, the edge cases I'm worried about, and a findings section our QA engineer fills in as they go. Writing one before handover almost always surfaces a scenario I hadn't thought about.
- **Release one-pagers** are for Customer Success. The problem, what we built, why it matters, what's included today, what's coming next and how it rolls out. No implementation detail, just what someone needs before a customer asks about it.

The way I think about it: the RFC asks _should we build this?_ The runbook asks _does it work?_ The one-pager answers _what do I tell customers?_

## What I've learned along the way

Write early. A rough draft shared on day one beats a polished one shared after the code is done. Say what you need from readers, and by when, because "thoughts?" rarely gets a decision. Keep it plain; if a product manager can't follow the background, it's too technical. And once something is decided, update the status at the top, even when the answer is "shelved". Future you will be grateful.

I don't write RFCs because a process tells me to. I write them because they make me a better engineer: slower to fall in love with my first idea, faster to find out when it's wrong. And the documents outlive the decisions. Months later, when someone asks _why does it work like this?_, there's an answer waiting.

_Do you write things down before you build them, or do you prefer to let the code do the talking?_
