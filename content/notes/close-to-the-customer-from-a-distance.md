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

I work from Birmingham and my epilot team is based in Cologne. One thing I can easily miss is what a colleague learns on a customer call. They know why a setting matters, what the customer already tried and what's happening at their go-live next week. By the time I pick up the ticket, all I might have is a sentence asking me to add an option.

I got a reminder of this from a colleague who followed one of my testing guides. They went looking for an option in Journey Builder and couldn't see it. I knew it only appeared after configuring something elsewhere. I'd written the guide assuming that anyone reading it would already have done that. Of course the colleague trying it for the first time had no reason to know.

## Reading the original request

I try to read the thread where a request started. If a supplier asks for a different label on a button, the surrounding conversation can tell me whether the wording is confusing, the action itself is wrong, or the supplier needs to match terminology on a letter their customers have already received. I could implement the same ticket for all three and only help one of them.

There's a detail I try to ask for before suggesting a solution. What happened immediately before the person noticed the problem? For the button example, perhaps the person has just read a confirmation email and is looking for a matching action. Or perhaps they got this far by following an old help article. The screenshot and the requested wording could be identical. The fix might belong in the email, the product or the article.

Being able to ask that question in the original project thread has been particularly helpful for me. The colleague who heard the request can correct my interpretation while the conversation is still fresh. I don't need them to give me a history of the whole account. A link to the page, the words the customer used and what they tried next are often enough to rule out the wrong approach.

Watching someone use the product has helped me catch things I'd never think to ask about. In one session I noticed the help articles didn't link to our developer docs. The person could follow the configuration instructions right up to the integration, then had to go looking for the technical instructions themselves. Both documents existed. The missing piece was a link between them.

When I watch someone configure a Journey, I try to resist explaining the first hesitation. I know which tab contains a setting because I helped put it there. Watching someone open two other tabs first tells me which names they associate with the task. It doesn't tell me to rename the tab immediately. I'd look for the same pattern in another session or ask a colleague to attempt the task from the same starting point.

## Trying it with a customer's starting point

Building a [demo website for a fictional utility](/notes/a-utility-that-doesnt-exist) gave me another version of this. I was embedding the same Journeys I spend my days working on. My starting point was now a supplier's homepage. I had a site header, a small phone screen and a colleague who needed to find the right example in front of someone else. None of those things shows up when I open one block in the builder.

It's a useful exercise if customer calls are hard to come by. Give yourself the same starting information a customer would have, open the public documentation and try the task outside your usual test account. I pay particular attention to anything I fix from memory. How would someone without my Slack history have found that answer?

## Sending some context back

Before a release, I write a short note for the colleagues who will explain it to customers. I try to include a task they can attempt, who gets the feature first and anything an existing customer would need to change. Their questions are part of my testing. A colleague asking “Which account should I try this with?” reminds me to check whether my example only works with my own setup.

I give a testing runbook a different job from the release note. The release note tells a colleague when they'd recommend the feature. The runbook gives them a starting configuration, something to change, and an outcome they can check. If the outcome is “it works”, I've left most of the work to the reader. If it's “the option appears after you add a rule, and disappears again when you remove it”, they can tell me exactly which part they couldn't reproduce.

When that colleague told me the option was missing, they were right about the instructions in front of them. They'd followed every step I'd given them. It made me pay more attention to the starting account I put in a runbook. A clean account and the one I've been developing with for weeks can give quite different answers to the same instructions.

If you're working remotely too, ask the person who wrote the next ticket for the thread or call note it came from. That's been the easiest change for me to keep up. I can usually read it in a few minutes and go back with one specific question while the conversation is still fresh.
