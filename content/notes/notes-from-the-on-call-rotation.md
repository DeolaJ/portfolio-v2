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

On one of my first-responder shifts, someone reported that they couldn't create a Journey from a blueprint. A blueprint gives you a starting configuration for a form. They clicked Create and the error appeared in the browser. As a frontend engineer I knew where that button lived, so I had an obvious place to start looking.

The same blueprint worked in another account. That was the detail I needed. The organisation where creation failed had no default design. I could have spent the afternoon reading the button component and learned very little about why that customer was blocked.

On our team the first responder picks up the incoming reports for the week. Some arrive as alerts. Others are questions from Customer Success, or an odd chart a colleague has spotted. The person's first question is often just “Can our customer carry on?” A link to a ticket proving that engineering has seen the issue doesn't do much for them if they have somebody waiting on the phone.

I also wrote the weekly update during those rotations. It's surprising how quickly writing a plain sentence exposes a gap in an investigation. “Creating from a blueprint failed” is an observation. “All blueprints are broken” is a much larger claim. To make that claim I'd need to try another blueprint, another organisation and preferably the same blueprint in an organisation where creation still works.

## Following one request

On our on-call rotation I learned to write down three things before I get attached to a theory. What did the person try? What did they actually see? What's the smallest difference between that setup and one that works? For the blueprint issue, that last question took me from the browser to the request and then to how designs were stored.

I followed the request across the services involved and worked with their owners on two fixes. Journey creation had to cope with an organisation that had no design. We also fixed the edit that could leave the organisation without a default in the first place. I found it much easier to involve another engineer once I could show them the same blueprint succeeding in one account and failing in another.

One small improvement to my handovers was including the comparison that ruled something out. “The same blueprint works when a default design exists” gives the next engineer a starting point. They can check the assumption against the service they know. “Could you take a look at blueprints?” sends them back to the beginning. The first approach also makes it easier for me to stay involved after I've reached a part of the stack I don't own.

## A form can look fine and still send the wrong thing

In another case an embedded Journey was making a request to a product catalogue before it had the values from the first step. The form rendered. If I'd stopped after seeing the inputs, I could easily have concluded there was nothing to fix. The difference showed up when I followed the request and compared what went out with what should have been on the step.

That's why I try to reproduce the customer's action before reading too much of the last release diff. For a timing issue, start with an ordinary page load and note the first moment a household could actually interact with the form. For a data issue, pick one dummy value you can recognise all the way through, then check where it first disappears. I find it much easier to ask a precise question of the code once I have that observation.

We also investigated a case where the first render of an embed had become noticeably slower. A fast local preview didn't settle it. We needed the form on a host page, measured from the point where the host asked for it. Once we'd addressed the delay, the meaningful check was to repeat the original measurement. A successful deployment only told the colleague waiting for an update that new code was out.

## The missing iframe visits

One dashboard gave me a lesson I'd happily have learned some other way. We were following adoption of our new web component alongside the existing iframe embed. The chart looked encouraging. Then we found that iframe sessions had stopped coming through to monitoring. We were comparing visits from one working source with visits from a source that was missing data.

Now, when a chart gives me especially pleasing news, I try an ordinary visit that _should_ show up. I want to see an event from that path before I use the chart to explain what our customers did. It's one of the cheapest checks a stint on call has added to my routine.

## Deciding what needs attention now

One question that helped me on the rotation was whether anyone could make progress while we investigated. A form taking longer to appear and a team unable to create any new Journeys both deserve an explanation. They need a different first response. If there's a working route for the person who is blocked, getting it to Customer Success may be the most useful thing I can do in the next five minutes. That buys time to understand the underlying problem without making the customer wait for my whole theory.

I also separate reproducing the symptom from proving its cause. Creating from the same blueprint in a second organisation was enough to question a frontend-only explanation. It didn't yet prove what removed the original default. To get there we needed the sequence that changed which design was marked as the default and the engineers familiar with that behaviour. Writing those as two separate findings made it possible to update the people waiting on us without giving them a confident explanation we'd have to take back later.

## What I write down before handing over

When I'm weighing a rollback against a small repair, I try to state what each would restore. Can someone resume their work immediately by going back a release? Has the change already written data that an older version will read differently? Is there a smaller option the feature owner can switch off? The answer depends on what actually reached the customer. The investigation gives whoever makes that decision more than a guess about the last commit.

For the blueprint issue, for example, there are two regression cases worth keeping.

- Create a Journey in an organisation that starts without a design.
- Edit a design that isn't the default and check that the original default survives.

They protect different people. One is trying to use a blueprint today. The other already has a working setup and ought to be able to edit a design without breaking what their colleague does tomorrow.

For the people talking to the customer I leave out most of that detail. They need the action that used to fail, the conditions under which we've checked it and whether the customer needs to retry or reconfigure anything. I like to include what we still haven't verified, especially if the customer has a setup we couldn't reproduce exactly. It gives the next person on the rotation a concrete follow-up too.

Before I did the rotation, I'd probably have called the blueprint issue done once I understood why the request failed. The colleague who raised it still had to go back to a customer. Being able to tell them they could retry Create, in the account that failed the first time, turned out to be the part of the fix they were waiting for.
