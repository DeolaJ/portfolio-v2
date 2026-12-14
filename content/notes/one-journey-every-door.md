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

The two copies could start out looking identical and still become two genuinely different services. Suppose the supplier adds an explanation about when a new payment amount takes effect. The web team updates the public flow, tests it and tells Customer Success the wording has changed. Somebody entering from the portal can still see the old explanation. From inside the company that might be two separate pieces of configuration. From the customer's side the same supplier has given two different answers.

I wanted to keep the part both customers share in one place. The opening page could explain what the service does, what information to have ready and whether the change would be immediate. The author could then decide at which point the answers depend on a particular account. Looking at an actual service made that boundary much easier to draw than looking at a list of login methods.

## Putting the decision inside the flow

I led the work on authentication for public Journeys. One of the most productive changes in the design was letting the author place a login block where knowing the customer's identity became necessary. The opening steps could now explain the service to anyone. A customer who signed in could go on to the part that needed their account.

There was another person to design for. What happens to someone who doesn't have a portal account? For some services the supplier can offer a guest route and collect the details a member of staff will need later. For others, it needs to explain why the person can't continue and give them a sensible way out. An author can make that decision for the service they're building.

![An example Journey branches at sign-in. An account holder can review a contract, while a guest can send a general request.](/notes/figures/guest-path.svg)

A guest option deserves a little more thought than adding a second button. Take two tasks that sound similar. Asking how to change a monthly payment could end with a member of staff getting back to you. Changing the amount on a specific contract is an account action with a different outcome. If the guest path ends with the same “Your payment has been updated” confirmation as the account path, the interface has made a promise the supplier can't keep.

I find it useful to write those two confirmation screens before deciding which questions belong on each route. The account holder might need to see which contract they changed and when the new amount applies. The guest needs to know they've sent a request, whether the supplier will contact them and what they can do in the meantime. Sometimes there's no useful guest service to offer. A short explanation and somewhere relevant to go is a much more considerate ending than repeatedly presenting a sign-in screen.

## Which person are we talking about?

Energy forms can collect details for more than one person. An owner might be organising something for a tenant, for example. If the person completing the form creates an account halfway through, whose details should be associated with it? It's easy to read a field called “contact” in code and forget there might be two perfectly valid contacts in the same form.

I wanted the person configuring the service to be able to reason about that choice. An account someone already uses, a registration they've just started and a registration still waiting for confirmation can all feel like “I've signed up” to someone filling in a form. They need different instructions. This is exactly the kind of detail I want a colleague from the portal team to review while it's still a sketch. They see these transitions every day and can spot assumptions a Journey engineer might make about them.

A practical question for the author is where to place that first account-dependent question. Put the login block before the opening explanation and someone with no account has to make a decision with almost no information. Put all the questions up front and a person may spend five minutes answering them before discovering there's no route available to them. The right place is different for a general enquiry and a change to an existing contract.

I like putting someone from the service team in front of the guest route for that reason. Ask them to read the last screen and explain what their colleague will actually receive. If they expect a request to follow up and the screen says the change is complete, that's a product bug we can catch without writing another line of authentication code.

## The bit I underestimated

I thought adding single sign-on would mainly be about connecting the right login option. Then I followed the journey on a supplier's website. I'd already answered some questions, I was inside an embed, and signing in meant leaving that page. Where would I land afterwards? Would I recognise the form? Would I have to type everything again?

We designed the handover so someone who starts in an embed can finish on the Journey's own page after sign-in. That gave us somewhere predictable to bring them back to. It also meant explaining the change of page and checking the answers they returned to, including which information belonged to the signed-in account. That work needed engineers who knew the portal as well as people who knew the Journey.

My walkthrough for this has three starting points. Start on the supplier's public page, start in a portal where you're already signed in, then start again as someone who has only the letter that sent them to the website. For each one I write down what I expect to see before signing in, where I expect to return, and what the confirmation is allowed to say. I also try changing my mind at the login screen. A customer can discover halfway through that they don't have the information they need today.

That gave us something concrete to review across teams. The embed owner could look at the change of page. The portal owner could look at sign-in and registration. A colleague familiar with the service could tell us whether the guest confirmation made sense. The shared unit of discussion was one person's attempt to finish an errand. Nobody had to know the internals of every service to spot a missing step in that story.

A little exercise I'd recommend if you're building a similar flow is to draw it twice. Start once as the customer who already has an account and once as the person with only a letter from their supplier. I found decisions on that second walk-through that were completely invisible on the first.
