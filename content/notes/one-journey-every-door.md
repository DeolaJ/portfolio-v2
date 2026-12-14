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

Say you want to change how much you pay your energy supplier each month. You find the right page on their website. Before you type anything, it would be helpful to know what the service can do for you. Once you ask to see the amount on _your_ contract, you'd quite reasonably expect the supplier to check who you are.

Those are two moments in the same errand. For a long time our Journey Builder made the author choose between public and private for the whole thing. If a supplier wanted the process on its website and in its signed-in portal, it could end up maintaining two copies. Imagine updating the instructions in one and remembering the second copy three months later.

## Putting the decision inside the flow

I led the work on authentication for public Journeys. One of the most productive changes in the design was letting the author place a login block where knowing the customer's identity became necessary. The opening steps could now explain the service to anyone. A customer who signed in could go on to the part that needed their account.

There was another person to design for. What happens to someone who doesn't have a portal account? For some services the supplier can offer a guest route and collect the details a member of staff will need later. For others, it needs to explain why the person can't continue and give them a sensible way out. An author can make that decision for the service they're building.

![An example Journey branches at sign-in. An account holder can review a contract, while a guest can send a general request.](/notes/figures/guest-path.svg)

## The bit I underestimated

I thought adding single sign-on would mainly be about connecting the right login option. Then I followed the journey on a supplier's website. I'd already answered some questions, I was inside an embed, and signing in meant leaving that page. Where would I land afterwards? Would I recognise the form? Would I have to type everything again?

We designed the handover so someone who starts in an embed can finish on the Journey's own page after sign-in. That gave us somewhere predictable to bring them back to. It also meant explaining the change of page and checking the answers they returned to, including which information belonged to the signed-in account. That work needed engineers who knew the portal as well as people who knew the Journey.

A little exercise I'd recommend if you're building a similar flow is to draw it twice. Start once as the customer who already has an account and once as the person with only a letter from their supplier. I found decisions on that second walk-through that were completely invisible on the first.
