---
# Contentful "notes" fields
title: 'Let Customers Define Valid: Building a Validation Rules Engine Non-Engineers Can Use'
subtitle: "Why we let customers define their own validation rules, why regex alone wasn't enough, and where validation should run."
slug: 'let-customers-define-valid'
tags: ['Data Quality', 'No-Code', 'Product Engineering', 'Energy Tech']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 12
series: 'Building Journeys'
readingTimeMinutes: 6
summary: "Why letting customers define their own validation rules beats hardcoding formats like tax numbers and contract account numbers, and why catching a bad value at entry is far cheaper than fixing it after it reaches an ERP. It covers why plain regex wasn't enough for non-engineers, the deliberately small first release, and why storing rules as data lets the same rules run in the browser and on the server."
metaDescription: "How we built no-code validation rules so customers can define valid formats themselves, why regex alone wasn't enough, and where validation should run."
primaryKeyword: 'no-code validation rules'
keywords:
  [
    'no-code validation rules',
    'custom form validation rules',
    'validation rule builder',
    'regex validation for non-developers',
    'client-side vs server-side validation',
    'form validation data quality',
    'prevent bad data reaching erp',
    'validate tax number format',
    'pattern based input validation',
    'reusable validation rules',
  ]
socialHashtags: ['validation', 'nocode', 'productengineering', 'dataquality']
audience: 'Product engineers and PMs building configurable forms or no-code tools for business users who know their data formats better than the engineers do.'
context: 'Draws on the validation rules feature in epilot journeys: an RFC, a small serverless rules API, a dedicated micro-frontend for managing rules and its integration into the journey builder, later extended by colleagues to more rule types and to portals. It matters because energy companies, grid operators most of all, depend on identifiers like contract account and register numbers being exactly right before the data flows on into ERP systems.'
canonicalUrl: 'https://deolaj.com/notes/let-customers-define-valid'
crossPost:
  - platform: 'dev.to'
    why: 'Concrete regex and pattern rule examples and the client vs server validation question suit developers.'
  - platform: 'Medium'
    why: "The product lesson reaches PMs and no-code builders who don't read dev.to."
relatedNotes: ['catch-it-before-the-customer-does', 'never-key-on-a-label', 'rules-without-regret']
reviewChecklist:
  - 'Add an outcome claim only if you can cite it: no source was found that validation rules removed recurring ERP data-quality failures or that this was a top pain point for enterprise customers, so the post presents the ERP problem as motivation only.'
  - "Confirm the v1 scope (regex rules only, no preview UI, rules tab plus a rule picker in selected blocks, meter reading values a few weeks later), taken from the RFC's release scope and the merge requests, matches what customers got."
  - 'Check that the people credited as "a fellow engineer" (condition-tree format, used-by endpoints) and "colleagues" (second version of the rule builder) are happy with how they''re credited.'
  - "Confirm it's fine to say publicly that server-side evaluation is proposed, not shipped."
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Every form field has an opinion about what counts as valid, and usually it's the opinion of whoever built the form. That works for email addresses. It falls apart for a tax number, a contract account number or a commercial register entry, where the people who really know the format are our customers, not us. In this post I'll walk through why we let customers define their own validation rules in epilot journeys, why plain regular expressions weren't enough, what we shipped first, and what I've learned about where validation should actually live.

## The placeholder workaround

Journeys already had basic validation. You could mark a field as required, keep a date after a threshold, or limit the decimal places on a number. What you couldn't do was say "this field must look like _this_."

So builders improvised. They typed the expected format into the placeholder, something like `VK123456` for a contract account number, and hoped. The hint disappears the moment the customer starts typing, and nothing checks what they type.

The result was predictable. A tax number might arrive as `DE123456789` from one customer, `123/456789` from the next, and in some format nobody anticipated from the third. Contract account numbers with a fixed prefix, register numbers starting with `HRB` or `HRA`, energy market identifiers with their own patterns: all free text, all accepted.

Grid operators felt this most, since so much of their intake depends on identifiers like these being exactly right.

## What happens when bad data reaches an ERP

Here's the thing about a badly formatted value: nothing happens. Not at first.

The journey submits. The customer sees a thank-you page. The data lands in the system and everything looks fine. Then it travels onward, into document generation, into a workflow, into an ERP (enterprise resource planning) system like SAP, and _that's_ where it fails. Sometimes the ERP rejects it. Sometimes a person spots it and retypes it by hand.

Either way, the cost has moved. At the moment of entry, the one person who definitely knows the right value is sitting right there, typing. Days later, the person fixing it is an agent who has to go and find out.

The bad value isn't the point. It's _where_ it gets caught.

That reframed the project for me. The real job was moving the check back to the only moment where fixing a mistake is cheap.

## Why not just let people write regex?

The obvious solution is a box for a regular expression on each field. It's cheap to build, every runtime supports it, and for an experienced user it can express nearly any format. Here's a contract account rule as a regex, simplified:

```typescript
{
  type: 'regex',
  regex: '^VK\\d{6}$',
  error_message: 'Enter VK followed by 6 digits',
}
```

I took it seriously, and my RFC (request for comments) wrote down why it wasn't enough on its own. Most people configuring journeys aren't developers, and `^VK\d{6}$` is a wall of punctuation to them. A regex can't generate a helpful placeholder or tell a customer _which_ part of their input is wrong. And a regex pasted into one field isn't reusable, so the same format ends up copied into every journey, slightly differently each time.

## Rules as records, not settings

So the RFC proposed a **validation rule builder**: a new tab in Journey Builder, next to logic, where rules are first-class records with a title, a placeholder, an error message and a list of where they're used. A rule gets attached to a block, like a text input, or to a field inside a block, like the phone number in a personal information block.

Beyond regex, I sketched **pattern rules** that describe a format as a sequence of pieces, which is how people describe formats out loud anyway. Here's the same contract account number as a pattern, simplified:

```typescript
{
  type: 'pattern',
  patterns: [
    { type: 'static', value: 'VK' },
    { type: 'digits', count: 6 },
  ],
}
```

A non-engineer can read that. A product can generate a placeholder from it and point at the exact piece that failed. And super-rules that combine others with AND and OR cover cases like a tax number that's valid in either of two formats.

Because rules are records, they can be reused across blocks and journeys, and we always know where each one is used. That last part mattered more than I expected. You can't safely delete a rule if you don't know which journeys depend on it.

## What actually shipped

The RFC was ambitious. The first release wasn't, on purpose.

Based on feedback, v1 shipped with regex rules only, no preview UI, a rules tab in Journey Builder and a rule picker in selected block configurators. That was a real trade-off: we shipped the less friendly rule type first. But it put the foundation in front of customers sooner, and the foundation was the part that would be hard to change later.

I built the API (application programming interface) as a small serverless service that stores rules per organization. Then I built a dedicated micro-frontend (MFE) for creating, editing and deleting rules, and wired it into Journey Builder: the picker in the block configurators, a drawer for editing rules without leaving the journey, and the bookkeeping that keeps references right when blocks or steps are duplicated or deleted. A fellow engineer on the team added a condition-tree format for rules and the endpoints that track where each rule is used. End-to-end tests cover configuring rules in Journey Builder, and a few weeks later, rules came to meter reading values too.

Making the rule manager its own MFE was deliberate. Rules shouldn't belong to journeys. Journeys were just the first place that needed them.

## Where should validation run?

The natural follow-up question is where all of this should run. My answer is: both places, for different reasons.

**Client-side validation is for the person typing.** It's instant, it can explain itself, and it catches the mistake while the customer still has the right answer in front of them. That's what v1 does. The journey checks the input against its rule while the customer fills in the field, before they move on.

**Server-side validation is for everything else.** Browsers can be bypassed, and an API call or a data import never goes through a form at all. A rule that only lives in a form only protects the form.

The design choice that makes both possible is storing rules as data rather than code. A condition tree can be evaluated in a browser, in a backend, or anywhere else. Evaluating the same rules on the server, from the same rule store, has since been proposed as part of a broader validation effort. I'm glad we didn't bake the rules into the journey runtime, because it makes that step a move rather than a rewrite.

## What came next

The part I'm proudest of is what other people built on top. Colleagues have since shipped a second version of the rule builder, with comparison rules whose values can come from context (a contract's installment amount, say), rules for uploaded documents, and usage tracking for portals as well as journeys.

None of that needed a new foundation, only a rule that's a thing with an ID, a schema and a list of where it's used. I'll admit I didn't see all of those use cases coming. I just knew I didn't want to be the one hardcoding them.

The lesson I keep relearning is that customers usually know their data better than we do. Our job is to give them a vocabulary to describe their formats, and to check those formats at the moment fixing them is cheapest.

_What rule does your product hardcode that your customers could define better themselves?_
