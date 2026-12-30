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

You can read the instructions straight away. Your energy supplier only needs to know who you are when you ask to see the amount on your contract. Those are two moments in the same errand.

At epilot we call these step-by-step online services Journeys. Suppliers build them in Journey Builder, our no-code editor, and for a long time the builder asked them to pick public or private for the whole thing. I led the project that let them decide step by step instead.

One utility went on to use signed-in Journeys for things like meter readings and payment changes, with the same Journey on its website and in its end customer portal.

## The two-copies problem

A supplier who wanted one service in both places could end up maintaining two copies. Say they add a note about when a new payment amount takes effect. The web team updates the public version and tests it. Anyone coming from the portal still sees the old text.

Inside the company, that's two pieces of configuration. To the customer, it's one supplier giving two different answers.

So I wanted the shared part to live in one place: what the service does, what to have ready and whether the change is immediate. The author then picks the point where the answers depend on a particular account.

## One new building block

A Journey is made of blocks, like an address or a date. We added a login block. The introduction stays open to anyone, and for a payment change the author places the login just before the first step that needs a contract.

![An example Journey branches at sign-in. An account holder can review a contract, while a guest can send a general request.](/notes/figures/guest-path.svg)

Our first version gave people two choices at that point: sign in or stop. Then think of someone with a question about their payment and no portal account. The supplier can still take the question and have a colleague follow up.

So we added guest steps for services that can offer that, and a clear exit for the ones that really do need an account.

One habit helps me here: write the last screen for each route before deciding the questions. The account holder might need to see which contract changed and when. The guest needs to know they've only sent a request, and what happens next.

## The part I underestimated

I thought single sign-on would mostly be about connecting the right login option. Then I followed it on a supplier's website. I had answered some questions inside the page, and signing in meant leaving it. Where would I land? Would I have to type everything again?

We designed it so someone who starts on the supplier's website finishes on the Journey's own page after signing in. That gave us a predictable place to bring them back to, though we had to explain the change of page.

It took more than one team. My team handling Journey embeds could check where someone landed. The team responsible for the end customer portal could check the account states, such as active or still waiting for confirmation. Someone who knew the service could tell us whether the supplier could deliver what the last screen promised.

Nobody had to understand everything. Writing the route down let each person check their part, without having to take on the whole feature.
