---
# Contentful "notes" fields
title: "A Utility That Doesn't Exist: Why the Demo Is Part of the Product"
subtitle: 'Why engineers should build demos, and what a website for a fictional utility taught me about our own product.'
slug: 'a-utility-that-doesnt-exist'
tags: ['Product Engineering', 'Sales Engineering', 'Customer Empathy', 'Web Components']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 15
series: 'Building Journeys'
readingTimeMinutes: 5
summary: 'Why engineers should treat demos as part of the product, told through a demo website for a fictional municipal utility with real epilot journeys embedded as web components. It covers what using your own product on a real page reveals, what session analytics said about how the site was used, and how a demo turned into a sales asset and possibly a product.'
metaDescription: "Why engineers should build demos: a website for a utility that doesn't exist became a dogfooding test, a sales asset and a product signal."
primaryKeyword: 'why engineers should build demos'
keywords:
  [
    'why engineers should build demos',
    'dogfooding your own product',
    'product demo website',
    'sales demo environment',
    'demo as part of the product',
    'engineering and sales collaboration',
    'web component embed demo',
    'energy utility website demo',
    'stadtwerk website',
    'measuring demo usage with session analytics',
  ]
socialHashtags: ['productengineering', 'dogfooding', 'demos', 'energytransition']
audience: "Product engineers and engineering leads who think demos are someone else's job, and sales engineers who want engineering closer to the demo."
context: "Draws on a demo website the author built in 2026 for a fictional German municipal utility, with real epilot journeys embedded as web components, used at an energy trade fair, at epilot's customer User Day and in sales demos. It shows product engineering reaching into sales: the demo was built the way a customer would build it, measured like a feature, and prompted customers to ask whether they could install it themselves."
canonicalUrl: 'https://deolaj.com/notes/a-utility-that-doesnt-exist'
crossPost:
  - platform: 'dev.to'
    why: 'Engineers are the readers the post argues with, and the dogfooding lessons are hands-on.'
  - platform: 'LinkedIn Article'
    why: 'Sales, marketing and energy-industry readers will recognize the trade fair and demo story.'
relatedNotes: ['leaving-the-iframe', 'close-to-the-customer-from-a-distance', 'past-the-pixels']
reviewChecklist:
  - 'Fill in the square-bracket placeholders: how the idea for the site started, and one concrete rough edge it surfaced (or cut that line).'
  - 'Re-check the FullStory numbers (about 1,500 sessions from about 220 visitors in 2026) and whether your own test sessions are included.'
  - "Get permission for the quotes and paraphrases (two colleagues, one customer at User Day) or keep them anonymous, and make sure the utility behind the tariff calculator can't be identified."
  - 'Confirm with marketing that the demo domain stadtwerke-2punkt0.epilot.io and the name "Stadtwerke 2.0" are fine to share, and that the site will stay up.'
  - "Check that the Blueprint section's hint at product direction is OK to say publicly."
  - 'Fill in the placeholder in "A door without a house": [Add: how the idea started, e.g. who asked for it or what prompted it.]'
  - 'Fill in or cut the placeholder in "Dogfooding only works if you don''t cheat": [Add: one concrete rough edge the site surfaced, and what happened to it.]'
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Most engineers think of demos as someone else's job. Sales runs the demo, marketing makes it pretty, and engineering ships the features being demoed. I get the logic, but I think it's backwards. For a lot of people, the demo is the first time they experience the product at all, and that makes it part of the product. Early in 2026, I built a website for a utility that doesn't exist, and it taught me more about our product than I expected. This post covers why engineers should care about demos, what building a demo with your own product teaches you, what the analytics said, and how a demo can turn into a sales asset and maybe something more.

## A door without a house

At epilot, I work on **journeys**: the flows energy suppliers put on their websites so people can sign up for a power tariff, order a heat pump or submit a meter reading. In the real world, a journey never lives alone. It sits on a utility's website, somewhere between a hero image, a navigation bar and a cookie banner.

In a demo, it's tempting to show a journey in the builder, or on a blank page, and ask people to imagine the rest. That's like showing someone a door without a house. So how do you show a prospect what _their_ website could feel like, without building their website?

You build a website for a utility nobody's heard of, because it doesn't exist. [Add: how the idea started, e.g. who asked for it or what prompted it.]

## Meet Stadtwerke 2.0

In Germany, a _Stadtwerk_ is a municipal utility, the local company that often supplies a town's power, gas, water and heat. So the site became **Stadtwerke 2.0**, a fictional municipal utility at stadtwerke-2punkt0.epilot.io. It looks and behaves the way a real utility website would, and the journeys on it are real epilot journeys.

I embedded every sales journey on the site as a **web component**, using our new embedding. That made the site a showcase twice over: once for the journeys themselves, and once for how naturally they sit inside someone else's page. For the e-world energy trade fair, I also created two advanced journey design showcases, to show how far you can take the look of a journey when a brand really cares about it.

## Dogfooding only works if you don't cheat

Building a demo with your own product is the purest form of dogfooding, as long as you build it the way a customer would. If the demo relies on a special path no customer ever touches, it shows you nothing about the real product.

Using your product as a customer is humbling. Rough edges stop being tickets in someone's backlog and become _your_ problem, on _your_ deadline, with a trade fair date that won't move. Does the journey pick up the page's fonts? What happens on a narrow phone screen? How does it behave below the fold, or under a sticky header? You rarely ask those questions in a builder preview. You ask them when the journey is on a real page and something looks slightly off.

[Add: one concrete rough edge the site surfaced, and what happened to it.]

That's the part I'd underline for other engineers. A demo is a test environment with a deadline and an audience. It finds gaps your test suite won't, because it tests the _experience_ rather than the function.

## The analytics said people actually used it

I added session analytics (FullStory) to the site, because I wanted an honest answer to an awkward question: would anyone actually use it? Plenty of demos get built with enthusiasm and then quietly forgotten.

People used it. The site went to e-world 2026, to epilot's customer User Day, and into deal-closing demos run by Sales, Marketing and project teams. Across 2026 so far, that adds up to about 1,500 sessions from about 220 visitors.

Those aren't marketing-site numbers, and they shouldn't be. The ratio is more interesting to me: roughly seven sessions per visitor. Some of that is probably a single laptop at a trade fair booth, which counts as one visitor and many sessions. Even so, the pattern is clear enough. People didn't look once and move on. They kept coming back to it, demo after demo, which is about the best signal an internal tool can get.

## From demo to sales asset

The most useful feedback came from people whose job is closing deals. A sales colleague called it "one of the best tools we have for demos." Another colleague told me some customers had asked whether epilot offers the website as a **Blueprint**, a ready-made package customers can install. And at User Day, a customer told us they'd love to have the website available, to get more ideas of how to use epilot.

That last comment says a lot. Customers weren't only asking about features. They were asking for a picture of what's possible. The website isn't the point. It's what people can imagine once they've seen a company like theirs using the product well.

The demo also became a reference point for customer work. When I built a tariff-calculator design for a utility, I recommended the web component embed, the same approach the demo site had been showing off all year. It's much easier to recommend something you've already seen work in front of real audiences.

## Maybe even a product

So is a demo website a product? Not today. But when customers ask whether they can install it, that's a product signal, and I try to treat it like one. A Blueprint version could give a utility a working starting point instead of a blank page, which fits how epilot customers tend to grow anyway: start with one use case, then expand iteratively.

## Why engineers should build demos

If this still sounds like marketing work, I'd push back a little. Here's what a demo gives you that a sprint rarely does.

**A real customer's view.** You use the product end to end, with no shortcuts, and you feel every rough edge yourself.

**A deadline that means something.** A trade fair doesn't slip. It forces you to decide what actually matters.

**A feedback loop with the people who sell.** Sales, Marketing and project teams will tell you what lands in front of customers, and what doesn't.

**Evidence.** Instrument the demo like you'd instrument a feature. Then you're not guessing whether it worked.

## First impressions are product work

A demo is often the first time someone sees what your product can do for them. If engineers treat it as someone else's job, they're handing off the first impression too. Building a utility that doesn't exist showed me where our product shines, where it still has rough edges, and what customers want to see next. Not bad for a website with zero actual customers.

_When did a demo last teach you something about your own product?_
