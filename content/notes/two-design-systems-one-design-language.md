---
# Contentful "notes" fields
title: 'Two Design Systems Walk Into a Portal: Moving Journeys to One Design Language'
subtitle: "Two good design systems still leave a seam. My plan for moving journeys to one, with customers' CSS riding on it."
slug: 'two-design-systems-one-design-language'
tags: ['Design Systems', 'Frontend Architecture', 'Rollouts', 'CSS']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 10
series: 'Building Journeys'
readingTimeMinutes: 4
summary: "How epilot ended up with one design system for portals and another for journeys, and why the fix starts with the data, not the components. You'll see a migration plan that keeps journey behavior shared, puts the new design behind a per-journey switch, and lets customers' custom CSS decide the order."
metaDescription: "A design system migration in progress: why two good design systems still leave a seam, and why customers' custom CSS decides the order."
primaryKeyword: 'design system migration'
keywords:
  [
    'design system migration',
    'migrating between two design systems',
    'react component library migration',
    'versioned design document',
    'single source of truth for brand settings',
    'custom css backwards compatibility',
    'css class name prefix migration',
    'per-feature switch for ui migration',
    'white label portal theming',
    'retiring a component library',
  ]
socialHashtags: ['designsystems', 'react', 'frontend', 'productengineering']
audience: 'Frontend engineers and design system maintainers planning a move from one component library to another.'
context: "Draws on epilot's in-progress move of Journeys from the Concorde component library to Spark, the design system its customer portals use, including the author's November 2026 RFC. At the time of writing it was in internal testing and no customer journey had changed yet. It matters because one design language lets a customer's brand look the same across portals, journeys and AI-driven surfaces."
canonicalUrl: 'https://deolaj.com/notes/two-design-systems-one-design-language'
crossPost:
  - platform: 'dev.to'
    why: 'Design systems and React readers, and the Concorde write-up it links to is already there.'
  - platform: 'Hashnode'
    why: 'Strong frontend architecture audience for migration stories.'
relatedNotes:
  ['your-escape-hatch-is-a-roadmap', 'accessibility-isnt-a-checkbox', 'leaving-the-iframe']
reviewChecklist:
  - 'Update the Where we actually are section if the Spark rollout has moved since late November 2026, when this was written during internal testing.'
  - 'Confirm naming Spark and hinting at journeys that render on any surface is fine to say publicly.'
  - 'Confirm the portal team colleagues are happy with the credit and the description of the versioned design document (a proposal, not shipped).'
  - 'Confirm both code snippets are simplified and not the real schemas.'
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Design systems are supposed to make a product feel like one thing. Run two of them side by side and you've built the seam yourself. At epilot, our portals use one design system and our journeys use another, and I'm in the middle of moving journeys over. This post covers how we got here, why the hard part isn't the components, and what the plan looks like. Fair warning: it's still in progress, so expect more plan than victory lap.

## How we ended up with two

Between 2024 and 2025 we spent about a year building **Concorde**, a React component library for journeys, the guided flows energy companies use to sell tariffs and collect customer data. Concorde replaced Material UI as the base for everything we wanted journeys to do better: dark mode, theming, animations. I helped build it, and I wrote up [what we learned from Concorde](https://dev.to/epilot/building-a-scalable-react-component-library-lessons-from-concorde-elements-kdi) if you want the long version.

Meanwhile, our portals, where end customers manage their contracts, readings and documents, standardized on **Spark**. Each decision made sense on its own. Both systems are good. That was never the problem.

## Nothing is broken

Picture an end customer logging into their energy supplier's portal and opening a journey to report a move. The portal looks one way. The journey looks almost the same, but not quite: different buttons, different inputs, slightly different spacing.

When I wrote the RFC (request for comments) for this work, I put it like this: nothing is broken, but it doesn't feel like one product.

Customers rarely say "your design tokens diverge." They just trust the experience a little less. So the components aren't the point. It's that moment when someone moves from one screen to the next and wonders, briefly, whether they're still in the same place.

## Before the interface, the data

The split went deeper than components. Colleagues on the portal team found that a single design could store the same brand setting in up to four places, and nothing said which one was current. So every product guessed, and they guessed differently. Change a logo, and whether it showed up depended on who was reading.

Their proposal, which I think is exactly right, is one **versioned design document**. Every setting lives in one place, a version field says which shape you're reading, and each renderer maps the same values onto its own components.

```js
// Simplified shape, not the real schema
{
  version: 1,
  colors: { primary: { light: "#0b6e4f" } },
  typography: { body: { family: "Inter" } },
  shape: { radius: "medium" },
  journey: { customCss: "..." }
}
```

For journeys, that's the groundwork for everything else. If Spark and Concorde read the same brand from the same place, a journey can switch designs without its brand drifting.

## What's built so far

In November 2026 I wrote the RFC for bringing Spark into journeys. Almost every journey block now has a Spark version, from address and contact details to products, file uploads and the final summary. The data, logics, validation and navigation stay shared, so a journey behaves the same in both designs. Only the look changes.

It all sits behind a **per-journey switch**. Inside a portal, a Spark journey takes the portal's design, so dark mode simply follows along. It also works when journeys are embedded elsewhere, as web components or in iframes. And if a Spark piece fails to load, the block falls back to its Concorde version instead of going blank. Not glamorous, but it's the kind of detail that lets you sleep.

## The hard part is other people's CSS

Customers and their agencies have written custom CSS (Cascading Style Sheets) against Concorde's class names, and our public docs promise that documented names keep working. That promise was the main blocker to plan around. Not a reason to stop, just the thing that decides the order.

The plan keeps the names and changes the prefix, so a stylesheet has a clear path across:

```css
/* Simplified: same name, new prefix */
.Concorde-Button {
  border-radius: 999px;
}
.Spark-Button {
  border-radius: 999px;
}
```

Two rules keep it safe. Switching a journey to Spark never changes its CSS at the same time; converting a stylesheet is a separate step someone chooses, previews and can undo. And journeys on customers' own websites, where most of the custom styling lives, move last and one at a time.

## Where we actually are

We're starting where journeys already sit inside our own products: portals first, then our AI-driven and workflow surfaces, then customer websites. Every stage can be switched off again.

Right now we're in internal testing, and no customer journey has changed yet. There's a polish list before the first portal pilots, a few gaps that exist in both designs that I don't want to carry into the new one, and end-to-end tests that need to run against both designs so neither can quietly regress. It's real progress. It's not done.

## So why bother?

The short answer is **one design language** across portals, journeys and the new AI-driven surfaces, so a customer's brand looks the same wherever their own customers meet it.

The longer answer is the one I'm quietly most excited about. Once every part of a journey exists in Spark, a journey no longer has to be one fixed page. It can be assembled from those parts on whatever surface needs it. That's the groundwork for journeys that render anywhere.

There's also a strange feeling in writing the plan to retire something I helped build. But Concorde did its job. It got journeys off Material UI and taught us what a journey actually needs from a design system. Retiring it isn't a failure. It's the plan working.

Consistency isn't a style guide you publish once. It's a migration you're willing to finish, carefully, with other people's work riding on it.

_Have you ever had to retire something you built? How did you know it was time?_
