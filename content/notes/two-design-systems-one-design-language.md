---
title: When the portal and the form feel like two different products
subtitle: What building Concorde taught me about changing the design of a Journey a customer already uses.
slug: two-design-systems-one-design-language
publishedAt: '2026-11-29'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Design Systems
  - Frontend Architecture
  - Rollouts
  - CSS
imageLink: /notes/covers/two-design-systems-one-design-language.webp
imageAlt: Blue and terracotta roof tiles meet along the same row.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Open your energy supplier's portal, choose to report a move, and watch the first screen of the form appear. The logo might be the same, but the buttons change shape, the spacing feels different and dark mode suddenly has its own interpretation of dark. You and I might recognise two component libraries. Someone trying to move house has a much simpler question. Am I still in the right place?

I helped build Concorde, the React component library we use for Journeys at epilot. The portal had its own design system. There were good reasons for both, but seeing a Journey inside a portal gave me a different perspective on some of the choices I'd helped make.

## The first migration taught me where the hard parts live

When we moved away from Material UI in Journeys, one of our first pieces of work was a product tile. It let us try the foundations on something we could actually ship. We could own the styling with CSS Modules and use CSS variables to carry design choices through the components.

Then we got to the date picker. Building a button from scratch and building all the calendar and keyboard behaviour we wanted were quite different commitments. We ended up combining our own components with headless primitives where they helped. I [wrote up that part of the Concorde story](https://dev.to/epilot/building-a-scalable-react-component-library-lessons-from-concorde-elements-kdi).

## What should survive a second design?

For the portal work, I started with an address block. If it needs a new appearance inside a portal, it should still read the same saved address, show the same required-field error and update the same Journey state. Copying the whole block to change its inputs would give us two implementations to maintain the next time address validation changes.

The direction I proposed was to share those behaviours and choose the presentation for a Journey. There's a dependency below the components too. If the portal reads the brand colour from one setting and the form reads an older copy, improving the Button component won't make the colours agree. Colleagues on the portal side worked through how both could read the same versioned design data.

The other people I have to consider are the agencies that wrote styles for existing Journeys. A documented CSS class may look like a detail of our implementation, but they've already shipped against it. I want an author to be able to preview a different design, try an existing stylesheet and choose when to switch.

That's how I judge this work while it's being tested. I take a Journey that already has a theme and some answers, open it in the other design, and finish the same task. The point where I have to relearn how to use it is where I go back to the component.
