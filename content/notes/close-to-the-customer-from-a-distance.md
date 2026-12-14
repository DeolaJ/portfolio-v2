---
title: How I stay close to customers while working remotely
subtitle: A support thread, a testing guide and a missing link taught me different things about the same product.
slug: close-to-the-customer-from-a-distance
publishedAt: '2026-12-05'
author: Adeola Adeyemo
series: How I Work
tags:
  - Customer Empathy
  - Remote Work
  - Product Engineering
  - Writing
  - Energy Tech
imageLink: /notes/covers/close-to-the-customer-from-a-distance.webp
imageAlt: An electricity meter shares a household cupboard with folded laundry.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I work from Birmingham with a team based in Cologne. One thing I miss out on quite easily is the conversation after the conversation. A colleague comes off a customer call knowing why a setting matters, what the customer tried already, and what's happening at their go-live next week. I might see one sentence from all of that in a ticket.

A good example for me was a colleague working through one of my testing guides for Journey Builder. An option I had documented wasn't visible until they'd configured something somewhere else. I knew about the dependency because I'd built it. They had followed my instructions and, quite reasonably, thought the option was missing.

## What I get from the original question

I try to read the thread where a request started. If a supplier asks for a different label on a button, the surrounding conversation can tell me whether the wording is confusing, the action itself is wrong, or the supplier needs to match terminology on a letter their customers have already received. I could implement the same ticket for all three and only help one of them.

I also like to watch how people use something after we've shipped it. One gap I noticed was between our help articles and developer docs. A person configuring the Journey could get as far as the integration step, then had to work out where the more technical instructions lived. From my side, both documents existed. From their side, the next step was missing. A link in the right place was enough to improve that handover.

## Sending some context back

Before a release, I write a short note for the colleagues who will explain it to customers. I try to include a task they can attempt, who gets the feature first and anything an existing customer would need to change. Their questions are part of my testing. A colleague asking “Which account should I try this with?” reminds me to check whether my example only works with my own setup.

You don't have to put every engineer on every customer call for this to work. Personally, I'd take the original question, a little of the conversation around it and the chance to ask one follow-up. Remote work gets quite a bit easier when people make room for that exchange in both directions.
