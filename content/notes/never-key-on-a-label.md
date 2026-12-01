---
# Contentful "notes" fields
title: 'Never Key on a Label: Why Integrations Need Stable Contracts'
subtitle: 'How a block rename quietly broke an integration, and how we made the contract between no-code and code stable.'
slug: 'never-key-on-a-label'
tags: ['Integrations', 'No-Code', 'APIs', 'Developer Experience']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 11
series: 'Building Journeys'
readingTimeMinutes: 6
summary: 'How renaming a form block in a no-code editor silently broke an integration, and why keying external code on labels or step positions is building on sand. It covers why we shipped stable block IDs instead of the custom variables my own RFC proposed, how the old format kept working, and how a builder that generates the integration code makes the contract visible.'
metaDescription: 'Why stable integration contracts matter: a block rename silently broke a no-code integration, so we moved to stable IDs and a builder that writes the code.'
primaryKeyword: 'stable integration contracts'
keywords:
  [
    'stable integration contracts',
    'stable ids vs display names',
    'no-code integration breaking changes',
    'silent failure in integrations',
    'backwards compatible api changes',
    'prefill embedded form fields',
    'form data injection',
    'additive api changes',
    'generate integration code snippet',
    'uuid vs human readable identifiers',
  ]
socialHashtags: ['integrations', 'nocode', 'apidesign', 'productengineering']
audience: 'Engineers and product managers building no-code products that developers integrate with, or APIs that depend on user-editable configuration.'
context: 'Draws on data injection in epilot journeys, which lets a host website or customer portal pre-fill an embedded journey, and on the 2026 move from keying injected data on block names and step positions to stable block IDs, plus a builder that generates the integration code. It matters for anyone whose no-code configuration doubles as an integration contract, and shows a product engineer changing course from their own RFC when scoping the real work.'
canonicalUrl: 'https://deolaj.com/notes/never-key-on-a-label'
crossPost:
  - platform: 'dev.to'
    why: 'A code-first story with TypeScript snippets and integration lessons developers can apply directly.'
  - platform: 'Hashnode'
    why: 'Fits readers who follow API design, backwards compatibility and developer experience.'
relatedNotes:
  ['leaving-the-iframe', 'catch-it-before-the-customer-does', 'let-customers-define-valid']
reviewChecklist:
  - "Confirm you're happy to say publicly that your RFC proposed custom variables, that they never shipped, and that what shipped in June 2026 is data injection keyed by stable block IDs plus the data injection builder."
  - 'Confirm that describing the broken integration only as "a large regional utility" is anonymous enough.'
  - 'Confirm the data injection builder is still on for everyone since September 2026, when the rollout flag was removed.'
  - 'Confirm the two post-launch fixes (re-attached embeds, skipped-step logic), described without naming any customer, ERP or ticket, are fine to share.'
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Every developer has a story about an integration that worked on Friday and quietly stopped working on Monday. No deploy, no error, no stack trace. Just data that used to arrive and now doesn't. Mine started with someone renaming a form block, about the most innocent thing you can do in a no-code editor. In this post I'll walk through how that broke an integration with our journeys at epilot, why the fix wasn't simply "use IDs", what we shipped in 2026, and what I'd tell anyone letting developers build on something non-developers edit every day.

## What data injection is for

Journeys are the configurable flows energy companies use for things like sign-ups, requests and meter readings. Builders assemble them from blocks in a no-code editor, and they can embed a journey in their own website or customer portal.

When a journey sits inside someone else's page, that page often knows things already. The visitor typed their postal code on the landing page. They're logged into the portal, so we know their name and email. Asking again is exactly the kind of friction that makes people close the tab.

That's what **data injection** is for. The embedding site passes values in, and the journey starts with those fields pre-filled, sometimes even on a later step.

## The contract nobody knew they'd signed

Here's roughly what an integration looked like (simplified):

```typescript
dataInjectionOptions: {
  initialStepIndex: 2,
  initialState: [
    {},
    { 'Persönliche Informationen': { firstName: 'Jane', email: 'jane@example.com' } },
    { 'Adresse': { city: 'Berlin', zipCode: '10115' } },
  ],
}
```

Look at what this code assumes. The personal information block is called exactly "Persönliche Informationen", in German, with that casing. It lives on the second step. The address block lives on the third. None of that was ever written down as a promise. It's just how the journey looked on the day someone wrote the code.

Builders change those things all the time. They rename blocks to make the editor easier to scan. They reorder steps after a usability test. They translate the journey for another audience. Each edit is reasonable, and each could break the integration.

The worst part was _how_ it broke. A block that didn't match wasn't an error. The value was simply ignored, so the journey loaded fine and the customer saw empty fields they'd already filled in somewhere else. We found out the way you always find out about silent failures: a large regional utility's integration stopped pre-filling after a block rename, and someone noticed.

The rename isn't the point. It's that the builder had no way of knowing they were editing an integration contract.

## Labels are for humans, IDs are for machines

The root cause is easy to say. Block names and step positions are **display properties**. They exist so humans can read and organize a journey, and humans are supposed to change them. Building a machine contract on top of them is building on sand.

Every block already had something stable: an internal ID, assigned at creation and never changed. So why not just use that?

Honestly, I argued against it. In my RFC (request for comments) I wrote that we couldn't ask developers to pass UUIDs (universally unique identifiers) around in their code, because nobody can read them. I proposed **custom variables** instead: readable names like `contact` or `address` that a builder deliberately binds to a block, so integrations reference a name the builder controls.

It was a nice idea with a real cost. It added a new concept for builders to manage, two naming systems living side by side during migration, and warnings for every case where they disagree. When we scoped the work, the question became: is the problem that IDs are unreadable, or that nobody should have to read them?

We went with the second framing. What shipped in June 2026 is data injection keyed by **stable block IDs**, plus a builder that writes the code for you. Here's the new shape, simplified:

```typescript
dataInjectionOptions: {
  initialStepId: '<step-id>',
  initialState: {
    // Personal information
    '<contact-block-id>': { firstName: 'Jane', email: 'jane@example.com' },
    // Address
    '<address-block-id>': { city: 'Berlin', zipCode: '10115' },
  },
}
```

The block name still shows up, but as a comment. The label is for the human reading the code, the ID is for the machine. A rename can make a comment stale. It can't break the integration.

So yes, I shipped the thing my own RFC said we shouldn't. I'd like to call that pragmatism.

## Backwards compatibility is part of the feature

There were integrations in production using the old format, and plenty of them worked fine because their journeys rarely changed. Breaking them to fix a fragility they'd never hit would have been a strange way to say sorry.

So the change is purely additive. The runtime looks at the shape of what it receives: an array means the legacy step-indexed form, an object means block IDs. If both a step ID and a step index arrive, the ID wins. If an injected step ID no longer exists, the journey falls back to the index or the first step instead of failing to load. The settings that lock injected fields got the same treatment.

Nobody has to migrate on a deadline. The builder just makes IDs the easy path.

## Make the contract visible

Fixing the format solved half the problem. The other half was that the contract lived only in a developer's code, where builders never look.

So the Embed configurator, where builders already copy the snippet for their site, now has a **data injection builder**. You pick a start step, choose blocks grouped by step, and select the fields you want to pre-fill. The fields come from each block's value schema rather than a hardcoded list, and a live preview shows the generated options in every embed snippet. It started behind a feature flag and has been on for everyone since September 2026.

Shortly after the first version, **smart pre-fill** made the inputs match what each block expects: a dropdown of the configured options for a choice block, yes or no for a binary input, a date picker for dates. The generated snippet now emits real booleans, arrays and numbers instead of quoting everything as text.

One small decision I'm fond of. If you've picked a block and typed a value but haven't added the row yet, the Apply button is disabled with a hint, rather than silently dropping your selection or quietly adding it for you. This dialog produces code that people paste into their own websites. Correctness beats convenience.

## A contract covers behavior, not just shape

The payload format is the visible part of a contract. The part people trip over is behavior: what the product does with the data once it arrives.

We added end-to-end tests that drive real embed pages, both the iframe and the web component, with injected data. We also started recording whether a session began with injected data, so those sessions show up in our monitoring.

And the bugs we fixed after launch were all behavioral. When a host page detached and re-inserted an embedded journey, injected values on the first step could be lost, so a downstream pricing request went out with an empty step. When a journey started on a later step through injection, the logic on the skipped steps never ran, so an availability check couldn't send an unserved postal code to the "unavailable" step. Both are fixed now. Both were _invisible_ from the payload's point of view.

## What I'd tell anyone exposing a no-code product to developers

**Anything a builder can edit is not an identifier.** Names, positions, translations, ordering. If it shows up in the editor as something you can change, don't let external code key on it.

**Silent failure is a design choice.** Ignoring unmatched data felt forgiving. In practice it moved the failure to a place nobody was looking.

**Ship the new contract next to the old one.** Additive changes, clear precedence, graceful fallbacks. Let people migrate when they're ready.

**Generate the contract instead of documenting it.** The best documentation for an integration is a snippet the product writes for you, from the journey as it is right now.

Thanks to my teammates on the Journeys team, who reviewed all of it.

Looking back, the lesson I keep returning to is about who the product is for. A no-code editor serves people who rename things freely. An integration serves code that needs nothing to move. Both audiences share the same object, and good design gives each of them their own handle on it.

_Where in your product is a display property quietly doing an identifier's job?_
