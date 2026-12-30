---
title: Renaming a field shouldn’t break a customer’s website
subtitle: How we let people edit a Journey without breaking the website that fills it in.
slug: never-key-on-a-label
publishedAt: '2026-12-01'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Integrations
  - No-Code
  - APIs
  - Developer Experience
imageLink: /notes/covers/never-key-on-a-label.webp
imageAlt: A paper label rests beside the metal label holder on a card catalogue drawer.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

One of our customers renamed a field. The Journey still opened, the address inputs were still there, but their website stopped filling them in.

Some background. A Journey is a step-by-step online service an energy supplier builds with epilot. Their website can pass in what it already knows, like your address, so you don't type it twice. We call that prefilling.

The old way of doing it found each field by its name and by which step it was on. Rename it or move it, and the connection broke. The person editing had done something completely reasonable. They had no way of knowing an agency had used that exact wording in code on another website.

It was easy to miss, too. The customer could still finish. They just had to type their address again. To catch that, you have to start where they started, on the website that already had it.

## An idea I changed my mind about

Every part of a Journey, which we call a block, already has a permanent ID. It looks like a long random code.

I argued against using it at first. I proposed giving each block a friendly second name, like `deliveryAddress`. It looked lovely in example code. Then we walked through it from the editor's side: one more name to invent, keep unique and think about every time they renamed something. I was asking a lot of them to spare a developer from looking at a random code.

So we used the permanent ID and removed the need to ever type it.

```js
const options = {
  initialState: {
    'f51df730-74e1-482e-b337-be3782891cad': { city: 'Berlin' },
  },
};
```

In Journey Builder, you pick the field by the name you recognise, enter a sample value and copy the finished code.

![Journey Builder shows a field being selected, with the finished code below.](/notes/figures/prefill-builder.webp)

_The prefill builder, shown in the [epilot SDK walkthrough](https://docs.epilot.io/docs/journeys/sdk/)._

That little tool is part of the design, not an afterthought.

## Don't break what already works

Existing websites shouldn't need an emergency change because we found a better way. The old format keeps working, and new setups use the ID.

## What we learned after launch

Two bugs taught me to test more than the case where everything goes right. When a website removed a Journey and added it back, the first step could lose its values. And when a website opened a later step directly, a check on an earlier step never ran, so someone could be sent down the wrong route.

Both took me back to the customer who renamed the field. They didn't care whether our code was well formed. They could see the address was missing.

If you're designing something developers will connect to, ask what happens when someone who has never heard of your API edits the other end.
