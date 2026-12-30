---
title: Can you finish a Journey with only a keyboard?
subtitle: How I test accessibility when our customers write the questions.
slug: accessibility-isnt-a-checkbox
publishedAt: '2026-11-27'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Accessibility
  - Product Engineering
  - Design Systems
  - Engineering Culture
imageLink: /notes/covers/accessibility-isnt-a-checkbox.webp
imageAlt: Tactile paving and a lowered kerb lead to a pedestrian crossing.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Try this on something you built. Pick a date without using your mouse. Open the calendar again, change your mind and press Escape. Where are you now?

I work on epilot Journeys, the step-by-step online services energy suppliers give their customers. We build the pieces, like date pickers and address fields. The supplier writes the questions and decides how they fit together. The person reporting a house move experiences all of those decisions at once.

## One fix, or a hundred

The same text input appears all over a Journey, so a mistake in it shows up everywhere. So does a fix. I started with these shared pieces and checked them at three levels.

Does the error message belong to the right field? Does that still work when a supplier writes their own label? And after pressing Continue, can someone find the problem and carry on?

I can fix the first once, but I need all three to know a person can finish.

## What I hear with a screen reader

A screen reader reads the page aloud. Take an on/off switch. Looking at it, I can see what it controls from the text beside it. Hearing “switch, off” leaves out the one thing I need. What did I just turn off? We fixed that, so the name and the state are read together.

We also changed what happens when a popup closes. You now land back on the button that opened it. Otherwise you might get your date and lose your place.

Automated checks help while the code is still fresh: they can tell me a control has no name at all. They can't tell me whether “Select” is a helpful name for four different controls on one step. That takes a person trying the thing.

## Working through an audit

An audit report can be a bit intimidating on the first read. The same problem listed against several pages makes the work feel much bigger than it is.

So I group findings by what causes them, fix it there, then check one complete task again. For each finding I want a step I can reproduce and a person who can act on it. Some belong to the team that owns the shared component. Others only need a setting changed, and there's no reason for that person to wait for the engineering work.

## It's a product problem too

A component can be built perfectly and still be given an unhelpful label. That's a reason to improve our defaults and the guidance in the editor, so the accessible choice is the easy one.

I also bring a designer in early. Where does a long explanation go on a narrow phone? What should still be visible when several fields fail at once? Those answers help people using a mouse too.

So don't stop at “is this field marked invalid?” Ask whether the person can reach it, correct it and get on with what they came to do.
