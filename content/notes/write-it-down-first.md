---
title: What I put in an RFC before I open the editor
subtitle: A practical way to invite feedback while a decision is still easy to change.
slug: write-it-down-first
publishedAt: '2026-11-26'
author: Adeola Adeyemo
series: How I Work
tags:
  - Writing
  - Product Engineering
  - Engineering Culture
imageLink: /notes/covers/write-it-down-first.webp
imageAlt: A sheet of tracing paper shows an alternative doorway over an architectural sketch.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

One of my proposals at epilot was for a CSS assistant inside Journey Builder. I had a problem I could describe, examples of customers asking for help and an idea for where the assistant should live. After review, we shelved it. I'm glad I wrote that one down. We eventually used some of the same work to solve the problem in a much smaller way.

An RFC is a request for comments. I write one when somebody else on the team knows part of the problem better than I do. For our Journey Builder checks, for example, I could have opened with the design of an issues panel. Describing a person deleting a question and leaving a rule pointing at it gave my colleagues a much better place to start. They could tell me whether they'd seen it happen.

Writing the opening this way changes who can help. A backend engineer might know we already detect a broken reference when saving. A designer can ask whether the author would know which step to go back to. Someone who helps customers can say the question was deleted deliberately and the author just needs a way to remove its old rule. All three can contribute before we agree there should even be a panel.

I also put a sentence near the top saying what I need from the reader. “Can the old builder still read a Journey saved with this proposal?” gives the engineer maintaining it something concrete to investigate. “Please review the architecture” could mean an afternoon of work and still leave the most important question unanswered.

## The short version I use

1. **What happened?** Pick one person, their task and the consequence. Include the workaround if there is one. It often explains why the problem has been tolerable until now.
2. **What are we deciding?** Write down the smallest plausible change and another option you seriously considered. Sometimes the other option is improving the docs. Say what each one costs the person using it.
3. **What am I unsure about?** Name the question and ask the person who can answer it. “Would this block someone from saving a working form?” gets me better feedback than “Any thoughts?”
4. **How will we try it?** Say who can try the change first, what would persuade us to continue and what we'd do if we're wrong.

For a small change, a few paragraphs will do. A proposal that changes saved data deserves more room because the person who has to undo it needs a credible plan. I tend to put that technical detail after the scenario so people can contribute without having to read every section.

## When the change needs more space

For a change that touches several teams I usually put a short summary first, then the problem people have today, its cause as far as we understand it, and the options we considered. After that I describe what would change for a customer, what we don't yet know and how we'd roll it out. Implementation details can sit further down. Somebody from Customer Success can question the scenario even if they never get as far as the data model.

I try to give the alternative a fair hearing. For a missing configuration reference, improving the help article is a real option. It costs much less than a panel. Its weakness is that the person who deleted the question may never know there's a reason to open the article. Writing that down tells a reviewer what evidence could change my mind. If they can show authors already look for help at precisely that point, my proposed solution has some work to do.

For small decisions I'll happily do this in a few paragraphs. Take the question of what to do with an unfinished row in a dialog that generates an embed snippet. The options are to include it, discard it or ask the person to complete it. A compact note with an example of the generated result and the reason for our choice is enough. Nobody needs a long design history to work out why the Apply button isn't available yet.

## Back to the CSS assistant

The customers asking for CSS had usually done a reasonable thing first. They'd looked at what the design editor could do, found a detail they couldn't quite get right and asked a colleague for help. Putting an assistant in the editor meant designing and maintaining a new interface for all of them. When we reviewed the proposal, the immediate need was smaller. Could the colleagues already answering those requests get a reliable answer without waiting for an engineer?

The examples in the RFC were still worth keeping. To answer even one request properly, you need to know which design the customer uses, which selectors we maintain and what styles are in place already. Later, a colleague built a skill for that job and I worked on the next version. By then we had real requests to try it against. The [write-up about the CSS skill](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa) has the implementation if you're interested.

## What QA and Customer Success need afterwards

My testing runbook has a different reader. I give QA a starting configuration, the actions I'd take and something observable at the end. I especially want a place to collect results I didn't expect. For a missing question, try opening a Journey made before the new check existed, follow the warning, repair it, save and reopen. Can you tell the repair stuck? Getting halfway through writing that sequence has a habit of revealing a state my design forgot.

The release one-pager is for the colleague who has to explain the change to someone else. What's available today? Who gets it first? Does an existing customer need to update anything? A link to the new setting or a short example does more work there than a diagram of the services behind it. I like writing both documents while I can still change the feature. If a colleague can't follow the runbook without me on a call, that may be feedback about the product as much as the document.

I also try to record what would persuade us to revisit a decision. A workaround being occasionally inconvenient is one thing. Colleagues needing the same workaround across several customers is new evidence. Someone reading the document six months later should be able to tell which assumption to challenge without having been in the original discussion.

Once the discussion is over, I go back and put the decision at the top. For the CSS assistant, “shelved” was worth writing down. The next person looking at the problem could see which part we'd decided against and which customer need was still there. I find that a much better starting point than hunting for the last reply in an old thread.
