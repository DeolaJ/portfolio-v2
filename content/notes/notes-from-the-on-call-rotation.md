---
title: What being on call taught me as a frontend engineer
subtitle: Following a failed Journey from the screen to the data behind it.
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

On our team the first responder picks up the incoming reports for the week. Some arrive as alerts. Others are questions from Customer Success, or something odd a colleague has spotted. The person's first question is often just “Can our customer carry on?” A link to a ticket proving that engineering has seen the issue doesn't do much for them if they have somebody waiting on the phone.

I also wrote the weekly update during those rotations. It's surprising how quickly writing a plain sentence exposes a gap in an investigation. “This action failed” is an observation. “This feature is broken” is a much larger claim. To make that claim I'd need to try another setup, another organisation and preferably the same action somewhere it still works.

## Following one request

On our on-call rotation I learned to write down three things before I get attached to a theory. What did the person try? What did they actually see? What's the smallest difference between that setup and one that works?

Say a button fails in one account and works in another. The error shows up in the browser, so as a frontend engineer I have an obvious place to start looking. The difference between the two accounts is often a better one. I find it much easier to involve another engineer once I can show them the same action succeeding in one place and failing in another.

One small improvement to my handovers was including the comparison that ruled something out. “The same steps work in this other account” gives the next engineer a starting point. They can check the assumption against the service they know. “Could you take a look at this?” sends them back to the beginning. The first approach also makes it easier for me to stay involved after I've reached a part of the stack I don't own.

## A form can look fine and still send the wrong thing

A form can render perfectly while a request behind it goes out with the wrong values. If I stop after seeing the inputs, I can easily conclude there's nothing to fix.

That's why I try to reproduce the customer's action before reading too much of the last release diff. For a timing issue, start with an ordinary page load and note the first moment a household could actually interact with the form. For a data issue, pick one dummy value you can recognise all the way through, then check where it first disappears. I find it much easier to ask a precise question of the code once I have that observation.

When something feels slow, a fast local preview doesn't settle it. I want to measure it where the customer meets it, then repeat the same measurement after the fix. A successful deployment only tells the colleague waiting for an update that new code is out.

## Deciding what needs attention now

One question that helped me on the rotation was whether anyone could make progress while we investigated. A page that's a bit slow and a team that can't work at all both deserve an explanation. They need a different first response. If there's a working route for the person who is blocked, getting it to Customer Success may be the most useful thing I can do in the next five minutes. That buys time to understand the underlying problem without making the customer wait for my whole theory.

I also separate reproducing the symptom from proving its cause. Reproducing it in a second setup can be enough to question my first explanation. It doesn't yet prove what's wrong. Writing those as two separate findings makes it possible to update the people waiting on us without giving them a confident explanation we'd have to take back later.

## What I write down before handing over

When I'm weighing a rollback against a small repair, I try to state what each would restore. Can someone resume their work immediately by going back a release? Has the change already written data that an older version will read differently? Is there a smaller option the feature owner can switch off? The answer depends on what actually reached the customer. The investigation gives whoever makes that decision more than a guess about the last commit.

For the people talking to the customer I leave out most of that detail. They need the action that used to fail, the conditions under which we've checked it and whether the customer needs to retry or reconfigure anything. I like to include what we still haven't verified, especially if the customer has a setup we couldn't reproduce exactly. It gives the next person on the rotation a concrete follow-up too.

Before I did the rotation, I'd probably have called an issue done once I understood why the request failed. The colleague who raised it still has to go back to a customer. Being able to tell them it's safe to try again is often the part of the fix they're waiting for.
