---
title: At what point should a customer have to sign in?
subtitle: How we made room for guests and returning customers in the same epilot Journey.
slug: one-journey-every-door
publishedAt: '2026-11-16'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Authentication
  - Product Engineering
  - No-Code
  - Energy Tech
imageLink: /notes/covers/one-journey-every-door.webp
imageAlt: Two doors open onto the same brick library lobby.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Should you have to sign in just to read how to change your monthly payment?

You can read the instructions straight away. Your energy supplier only needs to know who you are when you ask to see the amount on your contract. Those are two moments in the same errand, and for a long time our Journey Builder treated them as one. The author had to pick public or private for the whole thing.

I led the project at epilot that let suppliers decide this step by step. One utility went on to use authenticated Journeys for things like meter readings and payment changes, with the same Journey on its website and in its portal.

## The two-copies problem

A supplier who wanted a service on its website and in its signed-in portal could end up maintaining two copies. Say they add a note about when a new payment amount takes effect. The web team updates the public flow and tests it. Anyone coming from the portal still sees the old text.

Inside the company, that's two pieces of configuration. To the customer, it's one supplier giving two different answers.

So I wanted the shared part to live in one place: what the service does, what to have ready and whether the change is immediate. The author then chooses the point where answers depend on a particular account.

## Adding a login block

We added a login block to Journey Builder. The introduction stays open to anyone, and for a payment change the author places the block just before the first step that needs a contract.

![An example Journey branches at sign-in. An account holder can review a contract, while a guest can send a general request.](/notes/figures/guest-path.svg)

Getting there took a second pass. Our first version gave people two choices at the login block: sign in or stop. But think of someone with a question about their payment and no portal account. The supplier can still take the enquiry and have a colleague follow up.

So we added guest steps for services that can offer that route, and an exit step for the ones that really do need an account.

One habit helps me here: write the two confirmation screens before deciding the questions. The account holder might need to see which contract changed and when. The guest needs to know they've only sent a request and what happens next. If a guest reads that their payment changed while the service team expects an enquiry, that's going to be an awkward conversation.

## The part I underestimated

I thought single sign-on would mostly be about connecting the right login option. Then I followed the journey on a supplier's website. I'd answered some questions inside an embed, and signing in meant leaving that page. Where would I land? Would I recognise the form? Would I have to type everything again?

We designed the handover so someone who starts in an embed finishes on the Journey's own page after signing in. That gave us a predictable place to bring them back to, though we had to explain the change of page.

It also needed people from other teams. The embed team could check where someone landed. Portal engineers could check the registration states, including the difference between an active account and one still waiting for confirmation. Someone who knew the service could tell us whether the supplier could deliver what the last screen promised. Forms can also hold two valid contacts, say an owner and a tenant, so whose account is it?

Nobody had to understand every service behind the form. Writing the route down let each person check their part of it.
