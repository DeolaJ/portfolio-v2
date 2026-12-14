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

There's a detail I try to ask for before suggesting a solution. What happened immediately before the person noticed the problem? For the button example, perhaps the person has just read a confirmation email and is looking for a matching action. Or perhaps they got this far by following an old help article. The screenshot and the requested wording could be identical. The fix might belong in the email, the product or the article.

Being able to ask that question in the original project thread has been particularly helpful for me. The colleague who heard the request can correct my interpretation while the conversation is still fresh. I don't need them to give me a history of the whole account. A link to the page, the words the customer used and what they tried next are often enough to rule out the wrong approach.

I also like to watch how people use something after we've shipped it. One gap I noticed was between our help articles and developer docs. A person configuring the Journey could get as far as the integration step, then had to work out where the more technical instructions lived. From my side, both documents existed. From their side, the next step was missing. A link in the right place was enough to improve that handover.

When I watch someone configure a Journey, I try to resist explaining the first hesitation. I know which tab contains a setting because I helped put it there. Watching someone open two other tabs first tells me which names they associate with the task. It doesn't tell me to rename the tab immediately. I'd look for the same pattern in another session or ask a colleague to attempt the task from the same starting point.

## Being a customer of my own work

Building a [demo website for a fictional utility](/notes/a-utility-that-doesnt-exist) gave me another version of this. I was embedding the same Journeys I spend my days working on. My starting point was now a supplier's homepage. I had a site header, a small phone screen and a colleague who needed to find the right example in front of someone else. None of those things shows up when I open one block in the builder.

It's a useful exercise if customer calls are hard to come by. Give yourself the same starting information a customer would have, open the public documentation and try the task outside your usual test account. I pay particular attention to anything I fix from memory. How would someone without my Slack history have found that answer?

## Sending some context back

Before a release, I write a short note for the colleagues who will explain it to customers. I try to include a task they can attempt, who gets the feature first and anything an existing customer would need to change. Their questions are part of my testing. A colleague asking “Which account should I try this with?” reminds me to check whether my example only works with my own setup.

I give a testing runbook a different job from the release note. The release note tells a colleague when they'd recommend the feature. The runbook gives them a starting configuration, something to change, and an outcome they can check. If the outcome is “it works”, I've left most of the work to the reader. If it's “the option appears after you add a rule, and disappears again when you remove it”, they can tell me exactly which part they couldn't reproduce.

That little extra effort buys me something too. Questions start finding their way back to the engineer while the change is still easy to make. Sometimes the answer belongs in the documentation. Sometimes the documentation is perfectly accurate and the product is asking the customer to remember something we could show them. The conversation about the buried option was a good reminder of that.

You don't have to put every engineer on every customer call for this to work. Personally, I'd take the original question, a little of the conversation around it and the chance to ask one follow-up. Remote work gets quite a bit easier when people make room for that exchange in both directions.
