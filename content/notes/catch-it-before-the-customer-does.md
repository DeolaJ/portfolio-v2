---
title: What should a no-code builder let you fix in one click?
subtitle: How I designed configuration checks for the person editing a Journey.
slug: catch-it-before-the-customer-does
publishedAt: '2026-11-21'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - No-Code
  - Product Engineering
  - Data Quality
  - Customer Empathy
imageLink: /notes/covers/catch-it-before-the-customer-does.webp
imageAlt: A mechanic uses a gauge to check the rim of a bicycle wheel.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Suppose you remove a question from a form. Somewhere three steps later, a rule still uses the answer to that question. It's easy to do when you're making a quick edit, especially if somebody else built the original form. You can read the whole thing in preview and never realise that one route through it no longer works.

I worked on a panel in epilot's Journey Builder for exactly this kind of problem. The people using it might work in sales or operations at an energy supplier. Giving them the name of the rule that failed would make life easier for _me_. They need to know what their customer will see and where to go to fix it.

## Writing the message helped me design the check

I like to write an example message before I implement a validator. For the case above, I might write: “The heating question was removed. The rule on the next step still uses its answer. Choose a different question or remove the rule.” That's illustrative wording, but writing it makes three requirements obvious. We need to know what went missing, locate the thing that uses it and give the author a way back to that exact place.

We also had more than one way to change a Journey. A check written only for the builder would give a different answer for configuration changed through the API. We shared the checking logic so we could give both callers the same finding. The UI could then do the part it was good at, like taking the author to the right step.

## When I'd offer a fix

If a block still holds a reference to a validation rule that no longer exists, we can explain precisely what removing the dead reference will change. That's a reasonable candidate for a one-click repair. If two possible routes lead to a submit button, I can't tell which route the author intended to keep. Offering to repair that would be a fairly confident way to delete somebody's work!

I ended up separating three decisions that had looked like one in the first design. Can we detect the issue? Do we know enough to fix it? Is it serious enough to interrupt a save? Each needs its own answer. Even for a mechanical repair I want the author to choose it and see what changed.

If you have a panel like this in your product, try opening it with someone who didn't write the checks. Give them a form to repair and sit on your hands for a minute. The moment you feel the urge to explain a warning is usually the moment you've found your next edit.
