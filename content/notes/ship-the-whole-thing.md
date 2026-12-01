---
# Contentful "notes" fields
title: 'Ship the Whole Thing: My Principles as a Product Engineer'
subtitle: 'Nine habits for owning outcomes instead of tickets.'
slug: 'ship-the-whole-thing'
tags: ['Product Engineering', 'Engineering Culture', 'Career', 'Rollouts', 'Writing']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 1
series: 'How I Work'
readingTimeMinutes: 6
summary: 'Nine principles for product engineers who want to own outcomes rather than close tickets, each grounded in a real, anonymized example from building Journeys at epilot. They cover owning work end to end across teams, writing things down first, fixing the class of problem, treating escape hatches as a roadmap, measuring honestly, rolling out gently, staying close to customer context, making quality a habit and using AI without giving up judgment.'
metaDescription: 'Nine product engineering principles for owning outcomes, not tickets: RFCs, shared rulebooks, honest metrics, gentle rollouts and AI with human judgment.'
primaryKeyword: 'product engineering principles'
keywords:
  [
    'product engineering principles',
    'what is a product engineer',
    'owning outcomes not tickets',
    'engineering ownership mindset',
    'writing rfcs as an engineer',
    'mini rfc',
    'fix the class of problem not the ticket',
    'shared validation rules ui and api',
    'feature flag rollout org by org',
    'warning vs blocking validation',
    'measure your measurement',
    'accessibility tests in ci',
  ]
socialHashtags: ['productengineering', 'engineeringculture', 'ownership', 'buildinpublic']
audience: 'Product and software engineers who want to own outcomes rather than tickets, and leads shaping what good product engineering looks like on their team.'
context: "Draws on several years on epilot's Journeys team: authentication for public journeys across more than a dozen services, shared validation rules for the builder UI and API, turning custom CSS requests into built-in design options, flag-based rollouts and automated accessibility testing. It opens the How I Work series and introduces themes that other notes go deeper on, such as writing first, escape hatches and honest measurement."
canonicalUrl: 'https://deolaj.com/notes/ship-the-whole-thing'
crossPost:
  - platform: 'LinkedIn Article'
    why: 'A principles piece on ownership travels well with engineering leads and hiring managers.'
  - platform: 'dev.to'
    why: 'Practical, example-driven habits that working developers can apply on their next feature.'
relatedNotes:
  ['write-it-down-first', 'your-escape-hatch-is-a-roadmap', 'catch-it-before-the-customer-does']
reviewChecklist:
  - 'Confirm the figures are still accurate and fine to share: more than ten RFCs since 2024, more than a dozen services, more than 40 design options, four days.'
  - 'Confirm the examples are anonymized enough: no customer should be recognizable from the "large customer" or embedding stories, and you''re comfortable mentioning the tracking bug publicly.'
  - 'Confirm three details that were drafted for you match what you would say: the one-line description of Journeys, that the shelved RFC "made the need clear", and that accessibility tests run in CI.'
  - "Colleagues are credited by role only (QA, Customer Success, sales, other teams' engineers): add anyone you want to thank, and check with your manager or comms before posting externally."
---

_Nine habits for owning outcomes instead of tickets._

Most of what makes a feature succeed never appears in the ticket. The ticket says "add a check" or "support this setting." It doesn't say who will misconfigure it, what support will hear about it in six months, or how anyone will know it worked. I'm a senior product engineer on the Journeys team at epilot, the energy XRM, where we build the flows energy suppliers use to sell to and serve their customers online. Most of my actual job lives in the gap between the ticket and the outcome. This post is my attempt to write down the principles I lean on there, each with a real (anonymized) example. None of them are new. They're just the ones that have held up.

## What "product engineer" means to me

For me, a product engineer owns **outcomes**, not tickets. The code matters, obviously. But so do the RFC, the API shape, the tests, the rollout plan, the docs, and the support thread three weeks after launch.

Closing the ticket isn't the point. It's whether the problem actually went away.

Everything below follows from that.

## 1. Own it end to end

When we needed authentication for public journeys, the work cut across more than a dozen services, several of them owned by other teams. The polite option was to file requests and wait for their roadmaps to line up. Instead, I wrote the RFC, agreed on the approach with those teams' engineers, and made the changes myself, with them in the loop.

That isn't heroics. It's just the shortest path to an outcome when the blocker is _someone else's backlog_. And owning it meant owning the unglamorous parts too: the rollout, the docs, and the support questions afterward.

## 2. Write it down first

Since 2024 I've written more than ten RFCs, including a **mini-RFC**: a page or so for a decision too small for a full review but too big for a chat thread. Around them sit testing runbooks for QA and one-page release briefs for Customer Success.

Does all that writing slow me down? Less than you'd think. Writing is usually where I find out I don't understand the problem yet.

A shelved RFC still earns its keep. I once proposed an AI assistant for custom CSS, and reviewers (fairly) called it disproportionate, so we shelved it. Later, the same need was met by a lightweight AI skill. The RFC wasn't wasted. It had made the need clear, even though my proposed solution was the wrong size.

The same goes for writing that faces outward: docs with interactive Storybook examples, demo websites our sales team takes to trade fairs, and release notes people can actually act on. If nobody can see the work, it's hard for anyone to use it.

## 3. Fix the class of problem, not the ticket

Some support tickets come back every year like a seasonal cold. On Journeys, configuration mistakes were one of them: a journey that looks fine in the builder but trips up the end customer.

You can fix each one as it lands. Or you can ask why the builder let it happen. I built checks into the builder that flag the mistake and offer a **one-click fix**. The important part is under the hood: the UI and the API share _one rulebook_, so a journey changed through the API gets the same protection as one built by hand.

A shared rulebook isn't an implementation detail. It's what stops one fix from quietly drifting into two half-fixes.

## 4. Treat escape hatches as a roadmap

Every configurable product has an escape hatch. On Journeys, it's custom CSS. Requests for help with it kept coming in, and they looked a lot alike: colors, fonts, spacing.

That's not a support queue. That's a product spec your customers are writing for you, one request at a time.

So we treated it as a signal and turned the most common patterns into more than 40 built-in design options. Requests for colors and fonts stopped. That's the kind of success metric I trust most: not a launch post, but a whole category of request that quietly disappears.

## 5. Measure honestly, and measure your measurement

I learned this one the slightly embarrassing way. During a migration of how journeys are embedded on customer websites, the hope was that support tickets would drop. They didn't. And when I dug into the numbers, a tracking bug turned out to be hiding part of the traffic.

There was a tempting version of the story with nicer charts. I didn't tell it. The honest story was about the specific pains we'd removed, and that's what I wrote up.

My rule now: never claim a reduction when the number went up. And before you trust a number, check how it's measured. The dashboard is software too, and it has bugs.

## 6. Roll out gently, and listen

New features go out behind feature flags, org by org. It's slower on paper and faster in practice, because feedback arrives while the blast radius is still small.

Two moments stick with me. One new check turned out to be noisy, so once the first feedback came in, I removed it the same day. Another showed a blocking error that stopped a customer from saving their work. We turned it into a warning.

When to warn and when to block sounds like an engineering detail. It isn't. It's a **product decision** about whose time you're willing to spend, and it deserves to be made on purpose.

## 7. Context beats cleverness

I work remotely, and it would be easy to meet customers only through tickets. I try hard not to. I follow along in shared project channels with customers, watch session recordings of real people using journeys, and join demos whenever I can.

That context pays off as speed. When a large customer brought us two requests, both went live within four days. No clever architecture was involved. The speed came from already knowing their setup and what they were trying to achieve.

## 8. Make quality and accessibility habits, not projects

Accessibility often gets framed as a big project with a deadline. The European Accessibility Act certainly gave us one. But what actually helped was making it routine: automated accessibility tests across most of our components, so regressions show up in CI instead of in an audit.

Same with quality in general. I've added end-to-end tests where none existed, and our release testing sessions regularly catch issues before customers do. None of it is glamorous. All of it compounds.

## 9. Use AI as leverage, and keep judgment human

I use AI coding agents a lot: to explore unfamiliar code, sketch first drafts, write tests, and keep docs current. They've made me noticeably faster at the parts of the job I used to put off.

But every change still gets a real review. And my biggest lesson so far is that the model matters less than the **framing**. A clear problem statement and the right context get you further than switching to the newest model. Which, conveniently, is the same thing that makes a good RFC.

## What ties it together

Looking back over this list, the common thread isn't speed or clever code. It's _taking responsibility for what happens after the merge_. The RFC, the shared rulebook, the honest write-up, the warning instead of the error: they're all ways of caring about the person on the other end. Sometimes that's an energy supplier configuring a journey. Sometimes it's their customer trying to switch tariffs on a Sunday evening.

I don't get all of this right. I still ship checks that turn out noisy, and I still occasionally trust a chart I shouldn't. But these principles make it far more likely that when I'm wrong, I find out early and cheaply.

_What's one principle you'd add to this list, or one you learned the hard way?_
