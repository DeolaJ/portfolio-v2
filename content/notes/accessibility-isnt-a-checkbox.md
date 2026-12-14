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

I started with the shared inputs. An address block and a contact block can use the same text field, so a mistake in that component turns up in several places. Take an email field in an error state. I want to be able to hear which field failed, what I need to correct and whether the error has cleared when I try again.

There are two people I have to think about when I change a field like this. One is configuring it in Journey Builder, usually alongside several other fields. The other is trying to finish an errand with whatever the author chose. An accessible date picker helps them both. It still can't tell the second person whether “Date” means the day they're moving out or the day they want the new supply to start. That's information we need to make easy for the first person to provide.

I found it helpful to follow the issue upwards through the [component library we built](https://dev.to/epilot/building-a-scalable-react-component-library-lessons-from-concorde-elements-kdi). Take a field that visually shows an error. At the component level, can the control identify the message that belongs to it? At the block level, does that message survive when the author supplies a custom label? At the Journey level, can someone who pressed Continue find the field and recover? I can fix the first problem once, but I need all three views to know the person can finish.

For our components we used automated axe checks alongside interaction tests. An automated check can tell me that a control has no accessible name. An interaction test can open a dialog, press Escape and assert that focus returns to the button that opened it. Neither can tell me whether “Select” is a helpful name for each of four different controls on the same step.

When I'm unsure about calendar interactions, I like to compare them with the worked example in the [W3C date picker guide](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/). Then I try the actual Journey with a keyboard and a screen reader. Knowing what should happen makes it much easier to hear the moment something goes missing.

## What I hear with a screen reader

Take a toggle switch. I can usually tell what it does by looking at the text beside it. A screen reader announcing “switch, off” leaves out the one detail I need. What did I just turn off? We fixed the accessible names on our switches so the label and the state could be heard together.

We also changed what happens when a modal closes. Focus goes back to the control that opened it. An interaction test for a date picker can start at the calendar button, press Enter, choose a date and close the dialog. Then press Tab once more. If you land in the site navigation, you got your date but lost your place. It's worth trying Escape as well because cancelling can take a different path through the code.

We used lint rules to catch things like invalid roles in review and axe checks to catch issues in the rendered component. I like having both because they give fast feedback while the person who wrote the change still has the code open. I save the manual time for questions a passing test leaves unanswered. Would I know which field just failed? If I listen to the error by itself, do I know what I can enter instead?

## Working through the audit

I admit the report was a bit intimidating on the first read. Seeing the same problem listed against several pages made the work feel much bigger than it was. Once I opened the affected Journeys I could tell which reports shared a cause, which involved a choice the author had made, and which exposed something our own checks had missed.

When I reviewed findings from an external audit, the same issue could appear several times because several steps used the same component. Fixing each page individually would have been a lot of work and left the next person free to build another page with the same issue. I grouped findings by the component or configuration that caused them, then checked one complete task again after the fix.

For each finding I wanted a reproducible step and a person who could act on it. For a shared control that meant a small example the component team could run. For something introduced by the configuration it meant showing the author exactly which setting to change and why. If the issue was already fixed, I still wanted to try the reported sequence against the current Journey before saying so. Two focus bugs can look remarkably alike in a screenshot.

That distinction helped with sequencing. Returning focus correctly in the shared dialog helps each block using it, including blocks the audit never visited. Rewording an individual field might take the author a minute and make one live form easier to use that same day. There was no reason to make that person wait for the component work.

Some fixes belonged in the builder itself. A component can connect an input to its label correctly and still be given an unhelpful label by its author. That's a reason to improve the default and the guidance we give people configuring the form.

I try to bring a designer into the interaction as well. Where do we put a long explanation on a narrow phone? When several fields fail together, what should still be visible after the focus moves? Those decisions affect someone using a mouse too. Demonstrating the awkward bit in a real form is usually more productive than debating an isolated screenshot.

If you're reviewing a form of your own, try entering a wrong value halfway through and finishing with just the keyboard. Finding out that a field is invalid is only part of the job. The person still has to reach it, correct it and get on with what they came to do.
