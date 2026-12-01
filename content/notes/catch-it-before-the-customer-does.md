---
# Contentful "notes" fields
title: 'Catch It Before the Customer Does: Building an Attention Center for No-Code Configuration'
subtitle: "How we turned validators only engineers saw into a panel that tells no-code authors what's wrong, first."
slug: 'catch-it-before-the-customer-does'
tags: ['No-Code', 'Product Engineering', 'Data Quality', 'Customer Empathy']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 5
series: 'Building Journeys'
readingTimeMinutes: 5
summary: "How we turned a backend validator whose findings only engineers ever saw into an Attention Center for the people configuring no-code journeys. You'll learn why validators deserve to be treated as product, why one shared validator package should serve both the UI and the API, how to decide when to warn and when to block a save, and how to design one-click fixes that are provably safe and never silent."
metaDescription: 'No-code configuration validation as product: one shared rulebook for UI and API, when to warn vs. block a save, and one-click fixes that are never silent.'
primaryKeyword: 'no-code configuration validation'
keywords:
  [
    'no-code configuration validation',
    'validation ux in no-code builders',
    'warning vs blocking error',
    'when to block save validation',
    'share validation between frontend and backend',
    'shared validator package',
    'auto fix configuration errors',
    'one-click fix design',
    'silent failures in no-code tools',
    'issues panel ux',
    'reduce support tickets with validation',
    'feature flag rollout per organization',
  ]
socialHashtags: ['nocode', 'productengineering', 'validation', 'ux']
audience: 'Product engineers and designers building no-code or low-code builders, and anyone designing validation UX.'
context: "Draws on building the Attention Center in epilot's Journey Builder, the no-code builder energy suppliers use for customer-facing flows like tariff calculators and solar quote requests. It matters because silent configuration problems used to reach end customers first and come back as support tickets; the same shared checks now run live in the builder and on every save through the API, including configuration written by AI tooling. The warn-or-block rule of thumb is the most quotable takeaway."
canonicalUrl: 'https://deolaj.com/notes/catch-it-before-the-customer-does'
crossPost:
  - platform: 'dev.to'
    why: 'Concrete pattern with code: one shared validator package consumed by both UI and API.'
  - platform: 'LinkedIn Article'
    why: 'Warn vs. block and validators as product speak to product managers and designers, not just engineers.'
  - platform: 'Medium'
    why: 'Fits UX and product design publications that cover error and validation design.'
relatedNotes: ['rules-without-regret', 'let-customers-define-valid', 'never-key-on-a-label']
reviewChecklist:
  - 'Confirm the sources for the figures (hundreds of support tickets over three years, rising every year; 67 users since launch, 52 of them in November) and that epilot comms is happy to share them.'
  - "Confirm the feature name: internal docs use both 'Attention Center' and 'Issues Center'. Use whatever customers see in the product today, in the title too."
  - "Confirm 'ten checks, six with one-click fixes' still holds: it describes the panel at the wider rollout, and more checks have been added since."
  - "Make sure the example message and the code read as illustrative (not shipped wording or the real API), and that the customer who couldn't save stays unidentifiable."
---

No-code tools make a simple promise: you don't need an engineer to build this. The part nobody says out loud is that you also won't have an engineer nearby when it quietly breaks. For the second half of this year I worked on the **Attention Center** in epilot's Journey Builder, a panel that tells the people configuring journeys what's wrong before their customers find out. This post covers why validators deserve to be treated as product, why we share one rulebook between the UI and the API, how we designed one-click fixes, and the surprisingly hard question of when to warn and when to block.

## Silent failures are the expensive kind

Journeys at epilot are guided, multi-step flows, like a tariff calculator or a solar quote request. They're configured by non-engineers: people in sales, marketing and customer service at energy suppliers. That's the whole point. It also means the people making changes can't see the wiring underneath.

And the failures are mostly silent:

- A field is marked required, but no block renders it anymore, so nobody can finish.
- A logic rule reads a **context parameter** (a value passed into the journey from outside, like a campaign code in the URL) that someone deleted for an unrelated reason.
- A validation rule reference points at a rule that no longer exists.
- More than one submit button can be reached on the same path.

None of these throws an error when you save. They come back later as support tickets along the lines of “customers can't get past step 3,” which gives support and engineering almost nothing to go on. Over three years, journey configuration problems produced hundreds of support tickets, and the number went up every year.

## We already knew. They didn't.

Here's the part that stung. We were already detecting many of these problems. A validator in our backend checked journeys on save and reported what it found to our monitoring. The only people who ever saw those findings were us.

So if the system already knows something is wrong, why is the customer the first to find out?

Detection isn't the point. It's who gets to see it.

## Treating validators as product

A validator written for engineers produces log lines. A validator written for a configuring user has to answer four questions: what's wrong, where it is, what it means for _their_ customers, and what to do about it.

Picture someone on a utility's web team. Last month they deleted a validation rule in settings because it looked unused. Today the Attention Center shows something like: _A validation rule used by the meter number field no longer exists, so any value is accepted._ One click takes them to the block. Another removes the dangling reference. No ticket, no waiting.

That also meant curating. Not every internal finding is shown. Some are about internal structure that an author can neither interpret nor safely repair, and those stay on our side. The goal is that someone opens the panel and either fixes something concrete or sees “No issues found.” A panel full of noise teaches people that the product is fragile, which is the opposite of what we wanted.

## One rulebook, two readers

The most important technical decision was boring on purpose. The checks live in **one shared validator package** that both Journey Builder and the Journey API (application programming interface) depend on. Configuration in, structured findings out, no side effects.

A single check looks roughly like this:

```typescript
// Simplified: one check, shared by Journey Builder and the Journey API
export const missingValidationRule: Check = (journey, context) =>
  journey.blocks
    .filter((block) => block.validationRuleId && !context.rules.has(block.validationRuleId))
    .map((block) => ({
      severity: 'warning',
      target: { blockId: block.id },
      autoFix: 'remove-validation-rule-reference',
    }));
```

Journey Builder runs these checks live while you edit. The API runs the same checks on every save. So a journey gets checked however it's saved: in the builder, through a direct API call, or by AI tooling writing configuration on someone's behalf. There's no drift between what the UI considers valid and what the backend considers valid, and a new check only has to be written once.

Each consumer still chooses what to surface. “Worth alerting on internally” and “worth showing an author” are different questions, and the shared package doesn't force one answer.

There was useful prior art in-house, too. Our portal builder already had a simple error check for things like empty required fields and missing translations. Journeys now match that experience and go further, because most journey problems aren't empty fields. They're pieces of configuration that no longer agree with each other.

## Warn or block?

This turned out to be the real design question.

Our starting rule was that anything newly surfaced is a warning, not a blocker. Most findings describe journeys that are live and working today, and blocking would strand people on journeys they suddenly can't save. Only problems that break a journey for every customer, like having no way to submit at all, should stop a save.

We still got one wrong. “More than one submit button can be reached” started out as a blocking error, and it stopped a customer from saving a journey they needed to change. That check is a warning now.

A block is a promise that you're right in every case. A warning is a conversation. My rule of thumb these days: block only when you're certain the journey is broken for everyone, and warn whenever the author might know something you don't.

## Designing the one-click fix

Auto fixes follow two rules:

1. **Only fix what's provably safe.** Removing a reference to a rule that no longer exists, restoring a deleted context parameter that logic still reads, regenerating missing internal IDs. If the right fix depends on intent, like which of two submit buttons should stay, we explain the problem and link to it, and the author decides.
2. **Never fix silently.** The author is told exactly what changed. A repair nobody saw teaches people that journeys change for reasons they can't see, and that's the belief we were trying to undo.

By the time we widened the rollout, the panel covered ten checks, six of them with a one-click fix.

## Rolling out and listening

Version one went live in July for internal teams, then rolled out organization by organization behind a feature flag. That pace mattered more than I expected.

Early on, one check turned out to be too noisy. After feedback from colleagues who work with customers every day, we removed it the same day. Noise is the fastest way to teach people to ignore a panel, and once they ignore it, the important warnings go unread too.

Since launch, 67 people configuring journeys have used the Attention Center, 52 of them in November after the wider rollout. Some already use the one-click fixes, and session recordings show people opening the panel and fixing journeys themselves.

That last part is the one I care about. Not because the numbers are big. Because each of those fixes used to be a support ticket.

## Wrapping up

Validation usually gets treated as plumbing. When non-engineers configure your product, it's something more: the product's voice at the exact moment something is going wrong. Write it for the person who'll read it, share one rulebook everywhere a configuration can be saved, block rarely, and only fix what you can explain.

_Where in your product does the system already know something is wrong, while the customer is the last to find out?_
