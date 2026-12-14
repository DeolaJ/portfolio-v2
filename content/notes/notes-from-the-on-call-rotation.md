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

The button someone clicked was “create”. They were starting an epilot Journey from a blueprint, which is a reusable starting point for a flow. The error appeared in the browser, in a part of the product I recognised. The more interesting question was what was different about the organisation they were creating it in.

It had no default design. Trying the same steps with an account that already had one made everything look fine. Rebuilding the button would have been a very tidy way to spend the afternoon on the wrong problem.

On our team the first responder picks up the incoming reports for the week. Some arrive as alerts. Others are questions from Customer Success, or an odd chart a colleague has spotted. The person's first question is often just “Can our customer carry on?” A link to a ticket proving that engineering has seen the issue doesn't do much for them if they have somebody waiting on the phone.

I also wrote the weekly update during those rotations. It's surprising how quickly writing a plain sentence exposes a gap in an investigation. “Creating from a blueprint failed” is an observation. “All blueprints are broken” is a much larger claim. To make that claim I'd need to try another blueprint, another organisation and preferably the same blueprint in an organisation where creation still works.

## Following one request

On our on-call rotation I learned to write down three things before I get attached to a theory. What did the person try? What did they actually see? What's the smallest difference between that setup and one that works? For the blueprint issue, that last question took me from the browser to the request and then to how designs were stored.

There were two pieces of work. We needed to handle creating a Journey when there was no suitable design, and we needed to understand how editing a design could leave the organisation without a default in the first place. I worked through that with the engineers who knew those services. I found it much easier to ask for help once I could say where my observations stopped and where my guess began.

One small improvement to my handovers was including the comparison that ruled something out. “The same blueprint works when a default design exists” gives the next engineer a starting point. They can check the assumption against the service they know. “Could you take a look at blueprints?” sends them back to the beginning. The first approach also makes it easier for me to stay involved after I've reached a part of the stack I don't own.

## A form can look fine and still send the wrong thing

In another case an embedded Journey was making a request to a product catalogue before it had the values from the first step. The form rendered. If I'd stopped after seeing the inputs, I could easily have concluded there was nothing to fix. The difference showed up when I followed the request and compared what went out with what should have been on the step.

That's why I try to reproduce the customer's action before reading too much of the last release diff. For a timing issue, start with an ordinary page load and note the first moment a household could actually interact with the form. For a data issue, pick one dummy value you can recognise all the way through, then check where it first disappears. I find it much easier to ask a precise question of the code once I have that observation.

We also investigated a case where the first render of an embed had become noticeably slower. A fast local preview didn't settle it. We needed the form on a host page, measured from the point where the host asked for it. Once we'd addressed the delay, the meaningful check was to repeat the original measurement. A successful deployment only told the colleague waiting for an update that new code was out.

## Check the thing doing the counting

A different lesson came from looking at how many people were using embedded Journeys. We had different ways to embed a Journey, so it's tempting to compare the lines on a dashboard and read the gap as people moving from one to the other. But if one type of embed stops reporting, the other can look more popular without a single customer changing anything.

Now, when a chart gives me especially pleasing news, I try an ordinary visit that _should_ show up. I want to see an event from that path before I use the chart to explain what our customers did. It's one of the cheapest checks a stint on call has added to my routine.

## Deciding what needs attention now

One question that helped me on the rotation was whether anyone could make progress while we investigated. A form taking longer to appear and a team unable to create any new Journeys both deserve an explanation. They need a different first response. If there's a working route for the person who is blocked, getting it to Customer Success may be the most useful thing I can do in the next five minutes. That buys time to understand the underlying problem without making the customer wait for my whole theory.

I also separate reproducing the symptom from proving its cause. Creating from the same blueprint in a second organisation was enough to question a frontend-only explanation. It didn't yet prove what removed the original default. To get there we needed the sequence that changed which design was marked as the default and the engineers familiar with that behaviour. Writing those as two separate findings made it possible to update the people waiting on us without giving them a confident explanation we'd have to take back later.

## What I write down before handing over

When I'm weighing a rollback against a small repair, I try to state what each would restore. Can someone resume their work immediately by going back a release? Has the change already written data that an older version will read differently? Is there a smaller option the feature owner can switch off? The answer depends on what actually reached the customer. The investigation gives whoever makes that decision more than a guess about the last commit.

I also try to leave one regression case behind. For the blueprint issue I'd want a test for an organisation starting without a design and another for editing a non-default design. The first protects the person creating a new Journey. The second protects an existing team from getting into that state later. A fix to either end could pass its own test while the other problem quietly survives.

For the people talking to the customer I leave out most of that detail. They need the action that used to fail, the conditions under which we've checked it and whether the customer needs to retry or reconfigure anything. I like to include what we still haven't verified, especially if the customer has a setup we couldn't reproduce exactly. It gives the next person on the rotation a concrete follow-up too.

One thing I carry back to feature development is the short update we give the people supporting the customer. What happened, what can they do now and do they need to change anything? I used to think the interesting engineering ended once I understood the cause. Being the person someone is waiting on makes that last question feel quite a bit more important.
