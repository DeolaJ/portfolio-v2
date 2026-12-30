---
title: When the portal and the Journey feel like two different products
subtitle: What building one design system taught me about introducing another.
slug: two-design-systems-one-design-language
publishedAt: '2026-11-29'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Design Systems
  - Architecture
  - Rollouts
imageLink: /notes/covers/two-design-systems-one-design-language.webp
imageAlt: Blue and terracotta roof tiles meet along the same row.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I led the redesign of the building blocks behind epilot Journeys. Later I wrote a proposal for those same Journeys to use a different design system. I admit that felt a little odd.

Some context. Journeys are the step-by-step online services energy suppliers offer their customers. Their look comes from Concorde, our component library (a shared set of buttons, fields and menus). The end customer portal, where people sign in to see their account, uses another one called Spark.

Each is consistent on its own. But someone clicking from the portal into a Journey could reasonably wonder whether they had landed on a different website.

## Letting go of my own work

It was easy to feel protective of Concorde. We had put a lot into making dark mode, brand colours and keyboard behaviour work together.

But someone reporting a house move doesn't care which library we chose. They've just spent several minutes learning what the main button looks like in the portal. If the Journey styles it differently, our internal consistency hasn't helped them.

## Share the behaviour, change the look

I started with one example: the address block. In the portal it should look different, yet read the same saved address, show the same error and update the same answers.

Copying the whole block to restyle it would leave us two versions to fix every time address checks changed. So the direction I proposed was to keep one set of behaviour and swap the presentation.

The same goes for brand settings. If the portal reads a supplier's colour from one place and the Journey reads an older copy elsewhere, the next brand change will pull them apart again. Colleagues in the team responsible for the end customer portal worked through how both could read the same design settings.

## Customers have already built on this

Agencies have written their own styling for existing Journeys. It may look like an implementation detail to us, but they've shipped against it. I want an author to be able to preview the new design, try their existing styles and choose when to switch.

One test I'd include: start a Journey, make a deliberate mistake, switch the design and carry on with a keyboard. The error should still belong to the same field, and Continue should still take you to the same step.

I'm still proud of Concorde. It taught us what customers depend on, and I brought all of that into the proposal, including what to be careful about changing a second time. And if people move from the portal into a Journey without noticing anything, I'll be very happy.
