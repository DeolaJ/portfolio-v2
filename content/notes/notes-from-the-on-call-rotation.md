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

## Following one request

On our on-call rotation I learned to write down three things before I get attached to a theory. What did the person try? What did they actually see? What's the smallest difference between that setup and one that works? For the blueprint issue, that last question took me from the browser to the request and then to how designs were stored.

There were two pieces of work. We needed to handle creating a Journey when there was no suitable design, and we needed to understand how editing a design could leave the organisation without a default in the first place. I worked through that with the engineers who knew those services. I found it much easier to ask for help once I could say where my observations stopped and where my guess began.

## Check the thing doing the counting

A different lesson came from looking at how many people were using embedded Journeys. We had different ways to embed a Journey, so it's tempting to compare the lines on a dashboard and read the gap as people moving from one to the other. But if one type of embed stops reporting, the other can look more popular without a single customer changing anything.

Now, when a chart gives me especially pleasing news, I try an ordinary visit that _should_ show up. I want to see an event from that path before I use the chart to explain what our customers did. It's one of the cheapest checks a stint on call has added to my routine.

One thing I carry back to feature development is the short update we give the people supporting the customer. What happened, what can they do now and do they need to change anything? I used to think the interesting engineering ended once I understood the cause. Being the person someone is waiting on makes that last question feel quite a bit more important.
