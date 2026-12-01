---
# Contentful "notes" fields
title: "Accessibility Isn't a Checkbox: Lessons From Making Journeys EAA-Ready"
subtitle: 'What getting journeys ready for the European Accessibility Act taught me about treating accessibility as a habit.'
slug: 'accessibility-isnt-a-checkbox'
tags: ['Accessibility', 'Product Engineering', 'Design Systems', 'Engineering Culture']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 9
series: 'Building Journeys'
readingTimeMinutes: 5
summary: "How we got epilot Journeys ready for the European Accessibility Act by fixing shared components first, automating the mechanical checks and testing with a screen reader ourselves. You'll also see how to turn an external audit with 100 findings into a short list of root causes, and how to keep accessibility from slipping once the deadline has passed."
metaDescription: 'Making no-code journeys ready for the European Accessibility Act: fix components first, automate checks, test with a screen reader, triage audits.'
primaryKeyword: 'European Accessibility Act'
keywords:
  [
    'european accessibility act',
    'eaa compliance for web forms',
    'accessibility audit findings triage',
    'vitest-axe',
    'eslint-plugin-jsx-a11y',
    'accessible react component library',
    'screen reader testing for forms',
    'focus management when closing a modal',
    'accessible name for toggle switch',
    'automated accessibility tests in ci',
    'accessibility in no-code builders',
  ]
socialHashtags: ['a11y', 'accessibility', 'frontend', 'react']
audience: 'Frontend and product engineers making a configurable, customer-facing product accessible, especially under the EAA.'
context: "Draws on the author leading the work to make epilot Journeys ready for the European Accessibility Act, which started applying in June 2025, and on a 2026 external audit of one customer's seven self-service journeys (100 findings, customer not named). It shows accessibility handled as ongoing engineering practice: component-first fixes, automated checks, screen-reader testing and root-cause triage of audit findings."
canonicalUrl: 'https://deolaj.com/notes/accessibility-isnt-a-checkbox'
crossPost:
  - platform: 'dev.to'
    why: 'Active a11y and React communities, and the linked component library post is already there.'
  - platform: 'LinkedIn Article'
    why: "EAA readiness is on product and engineering leaders' minds; post a short version with a link."
  - platform: 'Medium'
    why: 'Accessibility publications reach designers and frontend engineers beyond dev.to.'
relatedNotes: ['two-design-systems-one-design-language', 'your-escape-hatch-is-a-roadmap']
reviewChecklist:
  - 'Confirm the audit can be described publicly as a customer with seven self-service journeys and 100 findings, with nothing that identifies them.'
  - 'Confirm the figure of more than 80% of components having accessibility tests is still current.'
  - 'Decide how to describe the accessibility hackathon with a customer (who hosted it, and whether it can be mentioned at all).'
  - 'Confirm the toggle switch and modal focus fixes are shipped, not only planned.'
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Most teams meet accessibility the same way. A deadline shows up, someone opens a spreadsheet, and the goal quietly becomes _make the red rows green_. I get the appeal; I've stared at that spreadsheet too. When the European Accessibility Act (EAA) started applying in June 2025, it brought the journeys we build at epilot into scope, and I got to lead the work of getting them ready. This post covers what we changed, what an external audit taught us in 2026, and why I now think of accessibility as an engineering habit rather than a project with an end date.

## Why journeys are a tricky place to start

Journeys are the forms and flows energy suppliers put in front of their own customers: choosing a tariff, reporting a meter reading, updating bank details. For a lot of people, they're the main way they deal with their supplier online. If one of them doesn't work with a screen reader, a real person can't finish a real errand.

Here's the twist. We build the blocks, but our customers configure the journeys. They write the labels, arrange the steps and style everything, sometimes with their own CSS. So accessibility is shared. Our job is to make every block accessible by default and hard to break through configuration. A vague label typed into the journey builder is something no linter on our side will ever catch.

That shaped the whole plan.

## Start at the bottom

We worked bottom-up: shared components first, then the blocks built from them, then whole journeys. It sounds slow. It's actually the fastest route, because every fix at the bottom flows upward for free. A text field that announces its error state properly fixes that issue in every block and every journey that uses it.

It also kept the scope honest. When you start from a full journey, every problem looks unique. When you start from the component library (I wrote about how we built it in [Building a Scalable React Component Library](https://dev.to/epilot/building-a-scalable-react-component-library-lessons-from-concorde-elements-kdi)), you quickly see that most issues trace back to a handful of components.

## Let the machines do the boring part

I'm not an accessibility specialist, and neither is most of my team. Studying the entire Web Content Accessibility Guidelines (WCAG) before touching any code wasn't realistic. So we leaned on automation for the mechanical problems and saved our human attention for everything else.

- **eslint-plugin-jsx-a11y** flags missing labels and invalid roles while you type, before anything reaches review.
- **vitest-axe** runs axe checks inside our component and app tests, so a missing accessible name fails the build.
- **Interactive tests**, written by hand, cover what static checks can't. Can you reach this with the keyboard? Does Escape close it? Where does focus land afterward?

Today more than 80% of our components have accessibility tests. That number matters less than what it protects. Journeys change constantly, and a fix without a test is a fix with an expiration date. The tests aren't the point. They're how we make sure next quarter's refactor doesn't quietly undo this quarter's work.

## Then put yourself in the user's seat

Automated checks will tell you an element has a name. They won't tell you whether that name makes any sense. For that, I turned on a screen reader, put the mouse away and tried to complete journeys the way our users would.

It's humbling. A toggle switch without a reliable accessible name gets announced as little more than "switch, off". Off _what_? A dialog that closes without returning focus drops keyboard users back at the top of the page, and they have to find their place again. Neither of these jumps out of a basic automated scan. Both make a journey miserable to use.

So we fixed them properly. Toggle switches now always carry an accessible name, and closing a modal returns focus to whatever opened it. We also reworked error guidance so it says what went wrong and how to fix it, and so screen readers actually announce it. Keyboard support and screen-reader navigation became things we test on purpose, not things we hope work. Whenever a fix changed how something looked or behaved, our designers were part of the conversation, because an accessible pattern nobody wants to use isn't much of a win.

## Audits are gifts, even big ones

In 2026, a customer had seven of their self-service journeys audited by an external accessibility auditor. The report came back with 100 findings.

I'd love to say my first reaction was gratitude. It was closer to a small sinking feeling. Then I started reading, and that changed quickly. Many findings described the same component behaving the same way on different steps. Some pointed at genuine gaps we hadn't seen. A few described behavior that was intentional, and some came from how the journeys themselves were configured.

So I checked every finding against the code and against running journeys, and wrote a response that sorted them into three buckets:

- **We fix it**, grouped by root cause rather than by row.
- **Intentional or already fixed**, each with an explanation instead of a shrug.
- **Configuration**, meaning things the journey owner can change today without waiting for a release.

The fixes went into a three-phase plan. Quick wins in shared components came first, because one change there helps every journey at once. Deeper changes to component semantics came next, and the larger pieces of work came last. We also added automated accessibility checks to our end-to-end tests, so the same issues can't sneak back in.

A hundred findings isn't the point. It's the handful of root causes behind them, and the order you fix them in. We prioritized by user impact: anything that stops someone from finishing a journey comes before anything that makes it slightly less pleasant. An audit gives you something that's very hard to get on your own, which is a careful outside look at your product, written down. That's a gift, even when it doesn't feel like one on day one.

## A habit, not a project

The biggest shift wasn't technical. Projects end. Accessibility can't, because every new block, every redesign and every configuration option is a fresh chance to get it wrong.

What keeps it going for us is boring in the best way. The linter runs in everyone's editor. New components don't get merged without accessibility tests. Screen-reader checks are part of how we review new blocks, not a special occasion. And we keep learning from people outside the team, whether that's an auditor's report or an accessibility hackathon with a customer, which reminded me how differently people approach the same journey.

None of this makes us perfect. It makes us faster at noticing when we aren't.

If I could go back to the start, I'd spend less time worrying about the size of the checklist and more time making the right thing the easy thing. Accessibility done as a checkbox gets you through a deadline. Done as a habit, it quietly makes everything you build better for everyone, including the people you never hear from.

_How does your team keep accessibility from slipping once the deadline has passed?_
