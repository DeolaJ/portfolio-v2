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

I helped build Concorde, the React component library we use for Journeys at epilot. The portal had its own design system, Spark. There were good reasons for both, but seeing a Journey inside a portal gave me a different perspective on some of the choices I'd helped make.

## The first migration taught me where the hard parts live

When we moved away from Material UI in Journeys, one of our first pieces of work was a product tile. It let us try the foundations on something we could actually ship. We could own the styling with CSS Modules and use CSS variables to carry design choices through the components.

Then we got to the date picker. Building a button from scratch and building all the calendar and keyboard behaviour we wanted were quite different commitments. We ended up combining our own components with headless primitives where they helped. I [wrote up that part of the Concorde story](https://dev.to/epilot/building-a-scalable-react-component-library-lessons-from-concorde-elements-kdi).

It was easy to feel protective of that work. We'd spent time making dark mode, theming and component behaviour work together. But the household reporting a move has no investment in our choice of React components. They've just spent several minutes learning what a primary action looks like in the portal. If the form opens and gives the same visual treatment to something else, our internal consistency hasn't helped them very much.

There's a less obvious version of the same problem. I can make a portal button and a Journey button look identical in a screenshot by giving both the same colour today. If one reads the organisation's current design and the other reads an older copy of the setting, the next brand edit will pull them apart again. A visual review on the day we ship won't catch that.

## What should survive a second design?

For the portal work, I started with an address block. If it needs a new appearance inside a portal, it should still read the same saved address, show the same required-field error and update the same Journey state. Copying the whole block to change its inputs would give us two implementations to maintain the next time address validation changes.

The direction I proposed was to share those behaviours and choose the presentation for a Journey. There's a dependency below the components too. If the portal reads the brand colour from one setting and the form reads an older copy, improving the Button component won't make the colours agree. Colleagues on the portal side worked through how both could read the same versioned design data.

Here's a sketch I use to explain the idea.

```js
const exampleDesign = {
  version: 1,
  colors: { primary: { light: '#0b6e4f' } },
  typography: { body: { family: 'Inter' } },
  shape: { radius: 'medium' },
  journey: { customCss: '...' },
};
```

The version tells a reader which shape it has been handed. The colours and typography give both renderers a common input. The Journey-specific section gives something like an agency stylesheet somewhere to live without making every product interpret it. A portal and a Journey can make different component choices and still agree on what the supplier's primary colour is.

On the address block, I'd keep one place that interprets the stored value, runs the relevant checks and sends the updated answer to Journey state. Each presentation can decide how to arrange the labels, suggestions and error message. If changing the border on the portal version requires copying how the postcode is saved, something has leaked across that boundary. A useful test is to enter an address in one presentation and reopen it in the other. Are the answers and validation state still intelligible?

The other people I have to consider are the agencies that wrote styles for existing Journeys. A documented CSS class may look like a detail of our implementation, but they've already shipped against it. I want an author to be able to preview a different design, try an existing stylesheet and choose when to switch.

## A design switch and a stylesheet migration are two decisions

Suppose an agency styled the submit button on a live Journey last year. Today a Journey author wants to see how that form looks in the portal's design. They might have permission to change the Journey and no idea who wrote the CSS. I'd like previewing the new presentation to leave them free to go back and compare. Rewriting the agency's stylesheet at the same time would make it much harder to diagnose a difference or undo the experiment.

I would try the stock design first, then the customer's stylesheet, then the same form embedded on their own website. Those are three separate questions. Can we render the same Journey in the second design? Do the supported styling hooks still reach the parts the agency needs? How does that result fit the surrounding site? A portal we control is a sensible place to start testing. Somebody else's carefully branded website deserves its own check before they opt in.

One thing I'd include in a review is an already-started form. Make a deliberate error, switch the design in a test environment, and check the next action with a keyboard. The error should still belong to the same field. The Continue button should still take you to the same step. That's the kind of continuity I care about more than whether the two screenshots line up to the pixel.

The [public styling guide for Spark](https://docs.epilot.io/docs/journeys/spark-custom-css/) shows how selectors for both designs can live in the same stylesheet.

That's how I judge this work while it's being tested. I take a Journey that already has a theme and some answers, open it in the other design, and finish the same task. The point where I have to relearn how to use it is where I go back to the component.
