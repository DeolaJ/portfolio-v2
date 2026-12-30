---
title: What being on call taught me as a product engineer
subtitle: Following a problem from the screen to the data behind it.
slug: notes-from-the-on-call-rotation
publishedAt: '2026-12-07'
author: Adeola Adeyemo
series: How I Work
tags:
  - On-Call
  - Reliability
  - Product Engineering
  - Engineering Culture
imageLink: /notes/covers/notes-from-the-on-call-rotation.webp
imageAlt: A desk lamp lights an open notebook beside a laptop before sunrise.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Someone reported that they couldn't create a Journey from a blueprint. A Journey is a step-by-step online service, and a blueprint is a ready-made starting point for one. They clicked Create and got an error.

As a frontend engineer, I knew where that button lived, so I had an obvious place to start. It was the wrong one.

## The difference that mattered

The same blueprint worked in another account. That was the detail I needed. The organisation where it failed had no default design, the saved look that new Journeys start with. I could have spent the afternoon reading the button's code and learned very little.

On our team, the first responder picks up whatever comes in that week: alerts, questions from Customer Success, an odd chart. I learned to write down three things before getting attached to a theory. What did the person try? What did they actually see? What's the smallest difference between that setup and one that works?

## Follow it past your own code

That last question took me from the browser to the request and on to how designs were stored. I worked with the owners of those services on two fixes. Creating a Journey had to cope with an organisation that had no design. We also fixed the edit that could leave an organisation without a default in the first place.

I didn't own those services. It was much easier to bring in another engineer once I could show the same thing succeeding in one account and failing in another. “Could you take a look at blueprints?” sends them back to the beginning.

## The customer is still waiting

The first question people ask is often “Can our customer carry on?” A ticket proving that engineering has seen it doesn't help someone with a customer on the phone.

So I separate two things. Is there a way to get this person moving now? And what actually caused it? If there's a workaround, sending it to Customer Success may be the most useful thing I can do in the next five minutes.

I also separate what I've proven from what I suspect. Writing them as two findings lets me update people without giving a confident explanation I'd have to take back.

## Done means they can retry

For the people talking to the customer, I leave out most of the technical detail. They need to know what used to fail, what we checked and whether the customer has to do anything.

Before the rotation, I would have called this one done once I understood why it failed. But my colleague still had to go back to a customer. Telling them they could press Create again, in the account that failed the first time, was the part of the fix they were waiting for.
