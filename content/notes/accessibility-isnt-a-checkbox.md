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

There are two people I have to think about when I change a field like this. One is configuring it in Journey Builder, usually alongside several other fields. The other is trying to finish an errand with whatever the author chose. An accessible date picker helps them both. It still can't tell the second person whether “Date” means the day they're moving out or the day they want the new supply to start. That's information we need to make easy for the first person to provide.

I found it helpful to follow the issue upwards through the [component library we built](https://dev.to/epilot/building-a-scalable-react-component-library-lessons-from-concorde-elements-kdi). Take a field that visually shows an error. At the component level, can the control identify the message that belongs to it? At the block level, does that message survive when the author supplies a custom label? At the Journey level, can someone who pressed Continue find the field and recover? I can fix the first problem once, but I need all three views to know the person can finish.

For our components we used automated axe checks alongside interaction tests. An automated check can tell me that a control has no accessible name. An interaction test can open a dialog, press Escape and assert that focus returns to the button that opened it. Neither can tell me whether “Select” is a helpful name for each of four different controls on the same step.

When I'm unsure about calendar interactions, I like to compare them with the worked example in the [W3C date picker guide](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/). Then I try the actual Journey with a keyboard and a screen reader. Knowing what should happen makes it much easier to hear the moment something goes missing.

## What I listen for

One of my favourite examples is a switch. Seeing the heading and the control next to each other, I know immediately what switching it on will do. Hearing just “switch, off” is a different experience. Adding a name solves half of it. I also want to hear the new state after I've changed it. Reading the markup in a pull request is a poor substitute for doing that once with the screen turned away.

Dialogs have a similar second half. I can write an interaction test that starts at the opener, presses Enter, makes a selection and dismisses the dialog. Then I press Tab one more time. If I land in the site navigation, the selection worked and I've still lost my place. That's the bit I'd put in a regression test. In the date picker I'd also try cancelling, because cancelling and selecting can close the same popup through different code paths.

We used lint rules to catch things like invalid roles in review and axe checks to catch issues in the rendered component. I like having both because they give fast feedback while the person who wrote the change still has the code open. I save the manual time for questions a passing test leaves unanswered. Would I know which field just failed? If I listen to the error by itself, do I know what I can enter instead?

## Read an audit the way a user would

When I reviewed findings from an external audit, the same issue could appear several times because several steps used the same component. Fixing each page individually would have been a lot of work and left the next person free to build another page with the same issue. I grouped findings by the component or configuration that caused them, then checked one complete task again after the fix.

My first reaction to the report was a small sinking feeling. Having an auditor show you where a real person could get stuck feels quite different from watching a test go green. I was particularly interested in the findings that hadn't come up in our own checks. Which assumption had we made that the auditor hadn't?

For each finding I wanted a reproducible step and a person who could act on it. For a shared control that meant a small example the component team could run. For something introduced by the configuration it meant showing the author exactly which setting to change and why. If the issue was already fixed, I still wanted to try the reported sequence against the current Journey before saying so. Two focus bugs can look remarkably alike in a screenshot.

That distinction helped with sequencing. Returning focus correctly in the shared dialog helps each block using it, including blocks the audit never visited. Rewording an individual field might take the author a minute and make one live form easier to use that same day. There was no reason to make that person wait for the component work.

Some fixes belonged in the builder itself. A component can connect an input to its label correctly and still be given an unhelpful label by its author. That's a reason to improve the default and the guidance we give people configuring the form.

I try to bring a designer into the interaction as well. Where do we put a long explanation on a narrow phone? When several fields fail together, what should still be visible after the focus moves? Those decisions affect someone using a mouse too. Demonstrating the awkward bit in a real form is usually more productive than debating an isolated screenshot.

If you only have time for one manual check today, pick an errand that matters, put your mouse to one side and deliberately make a mistake halfway through. Recovering from that mistake is part of finishing the form too.
