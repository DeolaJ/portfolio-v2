---
title: Can you finish the form with a keyboard?
subtitle: How I test accessibility in a product where someone else writes the questions.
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

Try this on a form you built. Pick a date without using your mouse. Now open the calendar again, change your mind and press Escape. Where are you? If you have to look around the page to find the focus outline, imagine doing the same thing without being able to see the page at all.

I work on Journeys at epilot. We build the date picker, the address inputs and the other pieces of the form. Someone at an energy supplier decides what to call them, the order they appear in and how they fit together. The person reporting a move or choosing a tariff experiences all of those decisions at once.

## Start with one field

When I was working on accessibility for Journeys, I found it useful to start with a shared input. Does its label still make sense when you hear it without the rest of the page? If I enter something invalid, can I find out what's wrong and get back to the field to correct it? Getting that right in one component benefits the address block, the contact block and other places that use it.

For our components we used automated axe checks alongside interaction tests. An automated check can tell me that a control has no accessible name. An interaction test can open a dialog, press Escape and assert that focus returns to the button that opened it. Neither can tell me whether “Select” is a helpful name for each of four different controls on the same step.

When I'm unsure about calendar interactions, I like to compare them with the worked example in the [W3C date picker guide](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/). Then I try the actual Journey with a keyboard and a screen reader. Knowing what should happen makes it much easier to hear the moment something goes missing.

## Read an audit the way a user would

When I reviewed findings from an external audit, the same issue could appear several times because several steps used the same component. Fixing each page individually would have been a lot of work and left the next person free to build another page with the same issue. I grouped findings by the component or configuration that caused them, then checked one complete task again after the fix.

Some fixes belonged in the builder itself. A component can connect an input to its label correctly and still be given an unhelpful label by its author. That's a reason to improve the default and the guidance we give people configuring the form.

If you only have time for one manual check today, pick an errand that matters, put your mouse to one side and deliberately make a mistake halfway through. Recovering from that mistake is part of finishing the form too.
