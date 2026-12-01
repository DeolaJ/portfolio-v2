---
# Contentful "notes" fields
title: 'One Journey, Every Door: Designing Authentication for Public Journeys'
subtitle: 'Why public vs. private was the wrong split, and what guest paths, identity and SSO redirects taught me.'
slug: 'one-journey-every-door'
tags: ['Authentication', 'Product Engineering', 'No-Code', 'Energy Tech']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 2
series: 'Building Journeys'
readingTimeMinutes: 6
summary: "Treating authentication as a step inside a journey, instead of a setting on the whole journey, let one journey serve a website, a portal and service agents. You'll learn how the auth gate works, why guest and exit steps matter, why identifying someone isn't the same as proving who they are, and how to keep a visitor's answers alive through an SSO redirect that starts inside an embed."
metaDescription: 'Authentication in multi-step forms as a step, not a setting: an auth gate, guest and exit steps, and keeping answers alive through SSO redirects.'
primaryKeyword: 'authentication in multi-step forms'
keywords:
  [
    'authentication in multi-step forms',
    'login step in a form flow',
    'continue as guest option',
    'guest checkout vs login',
    'sso redirect lose form data',
    'sso login inside iframe',
    'identity provider blocked in iframe',
    'iframe storage partitioning',
    'preserve form state across redirect',
    'single-use code redirect',
    'login with customer number and meter number',
    'public vs private forms',
  ]
socialHashtags: ['productengineering', 'authentication', 'sso', 'energytech']
audience: 'Product and frontend engineers designing login, SSO or guest flows for public, embeddable products.'
context: 'Draws on a few months of work redesigning authentication in epilot Journeys, the no-code customer flows energy suppliers put on their websites, in their portals and in front of their service agents. It matters because teams no longer have to maintain a public and a private copy of the same process: one journey per use case now serves every channel, with real authentication. Good hook for social copy: a login can be a door instead of a wall.'
canonicalUrl: 'https://deolaj.com/notes/one-journey-every-door'
crossPost:
  - platform: 'Substack'
    why: 'The draft was written with Substack in mind and reads as a first-person story.'
  - platform: 'dev.to'
    why: 'SSO through redirects and iframe storage partitioning are problems frontend developers search for.'
  - platform: 'LinkedIn Article'
    why: 'The multi-channel go-live story speaks to product people at energy suppliers and utilities.'
relatedNotes: ['leaving-the-iframe', 'write-it-down-first', 'ship-the-whole-thing']
reviewChecklist:
  - 'Confirm the product lead and the commercial lead are each happy to be quoted (even unnamed) and that both quotes are worded exactly as said.'
  - 'Confirm the November 12 go-live date, and that the municipal utility, the ERP partner and the other large customer are fine being described, even anonymously (likely needs epilot comms approval).'
  - "Get a quick OK from the security team on the security paragraph in 'Keeping answers alive through a redirect' before describing closed gaps in public."
  - "Confirm the 'legal requirement' framing of the cancellation sentence with someone who knows the regulation."
---

Every login screen is a small negotiation. The product wants to know who you are, and you just want to get your thing done. Most of the time the answer is a wall: sign in first, then we'll talk. This year I spent a few months on a different answer. Here's how we redesigned authentication in epilot Journeys, why "public vs. private" was the wrong split, and what I learned about guest paths, identity and redirects.

Quick context: **Journeys** are epilot's no-code customer flows. Energy suppliers put them on their website, in their portal or in front of their service agents. I led this work end to end, from the first RFC (request for comments, our written design proposal) to rollout.

## Two copies of everything

Until this year, every journey had to pick a side. A **public** journey lived at a URL anyone could open: embeddable on a website, shareable in an email, printable as a QR code on a letter. A **private** journey only opened inside an authenticated context, like a customer portal or a workflow.

Now picture a customer who wants to change their monthly installment. They land on their supplier's website, click "Change installment", and the journey needs their contract to show the current amount. That's customer data, so the journey has to be private, and the website can't host it.

So teams built the same process twice, a public copy for the website and a private copy for the portal, and kept both in sync. Forever.

Access mode isn't the point. It's _which step_ actually needs to know who you are.

## Authentication as a step, not a setting

We stopped treating authentication as a property of the whole journey and started treating it as a step inside it.

We called it the **auth gate**. A journey stays public up to and including the step with the login block, and every step after it requires a signed-in session. Nobody manages lists of protected steps: you place the login block, and the boundary follows it.

The detail that mattered most: protected steps aren't just hidden, they're never sent to an anonymous browser at all. Deep links, saved progress and logic jumps all route through the same gate, so no clever URL lands you past it. And saved progress stops at the gate, so private answers never sit in someone's browser storage.

Around that core sat smaller pieces: login and registration against any of an organization's portals, not just the end-customer portal; choosing which collected contact a new account belongs to (an owner and a tenant are not the same person); a clear message for pending accounts; and login methods per journey.

## Every door needs a way out

Here's the thing about gates: some people shouldn't have to pass through them.

The first version had no way around the login. Sign in, or stop. That works for a meter reading. It doesn't work for a cancellation journey, where hiding the cancel option behind a login isn't just bad UX. Keeping cancellation reachable is a legal requirement.

So we added **guest steps**. Steps after the gate can be marked as visible without signing in, and the login block then offers "Continue as a guest", which skips the private steps. For visitors who can't sign in and have no guest path, there are **exit steps**: a deliberate, friendly way out instead of a dead end.

Our commercial lead summed it up in one message: "continue as a guest basic ecommerce requirement finally achieved". It is basic. It also took a surprising amount of design to make it feel that way.

## Who you are isn't what you can prove

Not every energy customer has a portal account, and plenty don't even have an email address on file. For them we added login with customer details, such as a customer number plus a meter number, using login profiles another squad built alongside us.

This is where I had to slow down. A customer number and a meter number _identify_ someone. They don't _prove_ it. Both are printed on letters, and letters get left on kitchen tables. So the design has to be careful about what a journey shows after that kind of login.

## Keeping answers alive through a redirect

Single sign-on (SSO) was the part I underestimated. Our portals already supported identity providers, so I assumed it was mostly a button. It wasn't.

An SSO login is a full-page redirect. The browser leaves for the identity provider and comes back later, and everything the visitor typed lived in the page that just got thrown away. On a standalone journey the fix is straightforward: snapshot the progress before leaving, restore it on return.

Embedded journeys are harder. Identity providers refuse to run inside iframes, and browsers partition an embed's storage, so nothing it saves is readable by the journey's own page later. Sending people back to the customer's website meant per-customer redirect allowlists and no reliable way to reopen an embed tucked behind a button.

So when a visitor picks SSO inside an embed, the journey parks their answers on our server behind a short-lived, single-use code. Only the code travels in the URL. The browser moves to the journey's own page, which redeems the code, restores the answers and runs the normal SSO flow, in all three embed modes. The trade-off: the visitor finishes on the journey's page, not the customer's website. I'd make that trade again.

The security work mattered as much as the flow. The parked answers and the calls that identify a customer are bound to the journey's own token. Along the way we closed a path where a public journey token could search an organization's records, and made sure revoked API tokens are actually rejected. None of that is glamorous. All of it matters more than the button.

## Working across other people's services

By the end, this touched more than a dozen services, most of which my team doesn't own. What helped most was writing things down early: each piece started as an RFC that other squads could poke holes in before any code existed.

Not everything landed smoothly. Letting a journey pick which portal it logs into was debated as "more of a bugfix" than a feature. Fair. It was also the foundation for everything after it.

## What going live felt like

On November 12, a large municipal utility went live with authenticated self-service journeys on its website: meter readings, installment changes, bank details and billing address, including for customers without an email address. One journey per use case now serves the website, the portal and their service agents.

Our product lead put it simply:

> "This is the first time our multi-channel journeys are running in production, with real authentication."

Authentication had also been one of the biggest blockers in a large ERP (enterprise resource planning) partner's pilot, and it now works there. Another large customer realized their existing journeys could go straight into email campaigns and onto their website.

It wasn't flawless. During one demo, a journey created a brand-new contact instead of updating the existing one. A good reminder that "signed in" and "matched to the right record" are two separate promises.

## Wrapping up

Looking back, the biggest shift wasn't technical. It was changing the question from "is this journey public or private?" to "which step needs to know who you are, and how sure do we need to be?" Once authentication became a step, everything else (guests, exits, SSO, embeds) had somewhere to live.

Honestly, one of the more satisfying things I've shipped this year.

_Where in your product is a login acting like a wall when it could be a door?_
