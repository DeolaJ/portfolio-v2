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

I led a project at epilot that started with a fairly simple question. How far should someone get through a service on their energy supplier's website before they need to sign in? If I'm looking up how to change my monthly payment, I can read the instructions straight away. The supplier needs to know who I am when I ask to see the amount on my contract.

Those are two moments in the same errand. For a long time our Journey Builder made the author choose between public and private for the whole thing. If a supplier wanted the process on its website and in its signed-in portal, it could end up maintaining two copies. Imagine updating the instructions in one and remembering the second copy three months later.

The two copies could start out looking identical and still become two genuinely different services. Suppose the supplier adds an explanation about when a new payment amount takes effect. The web team updates the public flow, tests it and tells Customer Success the wording has changed. Somebody entering from the portal can still see the old explanation. From inside the company that might be two separate pieces of configuration. From the customer's side the same supplier has given two different answers.

I wanted to keep the part both customers share in one place. The opening page could explain what the service does, what information to have ready and whether the change would be immediate. The author could then decide at which point the answers depend on a particular account. Looking at an actual service made that boundary much easier to draw than looking at a list of login methods.

## Adding a login block

We put a login block in Journey Builder so the person configuring the service could make that choice. The introduction could stay open to anyone visiting the website. For a payment change, the author could place the block just before the first step that needs a contract. They could then update that opening explanation in one Journey, wherever the supplier used it.

This is easier to see with two routes through the same form. An account holder can review a contract. A guest can send a general request for someone to follow up on. Both visitors start with the same explanation and come away expecting quite different things from the supplier.

![An example Journey branches at sign-in. An account holder can review a contract, while a guest can send a general request.](/notes/figures/guest-path.svg)

Getting to that design took another pass. Our first version gave people two choices at the login block. Sign in or stop. That works for some services, but consider the person who has a question about changing a payment and hasn't set up a portal account. The supplier can still take their enquiry and have a colleague follow up. We added guest steps for services that can offer that route and an exit step for cases where the customer really does need an account.

I find it useful to write those two confirmation screens before deciding which questions belong on each route. The account holder might need to see which contract they changed and when the new amount applies. The guest needs to know they've sent a request, whether the supplier will contact them and what they can do in the meantime. Sometimes there's no useful guest service to offer. A short explanation and somewhere relevant to go is a much more considerate ending than repeatedly presenting a sign-in screen.

## Which person are we talking about?

Energy forms can collect details for more than one person. An owner might be organising something for a tenant, for example. If the person completing the form creates an account halfway through, whose details should be associated with it? It's easy to read a field called “contact” in code and forget there might be two perfectly valid contacts in the same form.

I wanted the person configuring the service to be able to reason about that choice. Someone with an active account and someone waiting for a confirmation can both reasonably tell the service team “I've signed up”. They need different instructions. This is exactly the kind of detail I want a colleague from the portal team to review while it's still a sketch. They see these transitions every day and can spot assumptions a Journey engineer might make about them.

A practical question for the author is where to place that first account-dependent question. Put the login block before the opening explanation and someone with no account has to make a decision with almost no information. Put all the questions up front and a person may spend five minutes answering them before discovering there's no route available to them. The right place is different for a general enquiry and a change to an existing contract.

One way to review the guest route is to ask a colleague from the service team to read the last screen. What would they expect to find in their queue afterwards? If they expect an enquiry but the customer has just been told their payment changed, the two of them are going to have a rather awkward conversation. That's a wording problem with a real consequence.

## Coming back after single sign-on

I thought adding single sign-on would mainly be about connecting the right login option. Then I followed the journey on a supplier's website. I'd already answered some questions, I was inside an embed, and signing in meant leaving that page. Where would I land afterwards? Would I recognise the form? Would I have to type everything again?

We designed the handover so someone who starts in an embed can finish on the Journey's own page after sign-in. That gave us somewhere predictable to bring them back to. It also meant explaining the change of page and checking the answers they returned to, including which information belonged to the signed-in account. That work needed engineers who knew the portal as well as people who knew the Journey.

My walkthrough for this has three starting points. Start on the supplier's public page, start in a portal where you're already signed in, then start again as someone who has only the letter that sent them to the website. For each one I write down what I expect to see before signing in, where I expect to return, and what the confirmation is allowed to say. I also try changing my mind at the login screen. A customer can discover halfway through that they don't have the information they need today.

Writing down the route helped when I needed people from other teams to review it. The embed team could check where someone landed on the way back. The portal engineers could check the registration states. Someone who knew the service could read the confirmation and tell us whether the supplier could deliver what it said. Each person could contribute without having to understand every service behind the form.

One utility went on to use authenticated Journeys for things like meter readings and payment changes. It could use the same Journey for a service on the website and in the portal. That was the part I wanted for the author from the beginning. When the instructions change, there's one place to edit them.
