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

A blank RFC is surprisingly easy to fill if I've already fallen in love with a solution. I can draw the panel, list the components and estimate the work. Then somebody in Customer Success asks what the person using it was trying to do, and I realise I've written three pages without answering the first question.

An RFC is a request for comments. I write them at epilot when a decision needs input from people with different bits of the picture. I find the first paragraph does most of the work. For our Journey Builder checks, I could start with “add an issues panel”. A more useful opening was to describe a person deleting a question and unknowingly leaving a later rule pointing at it. Now a reader can tell me whether they've seen that happen and what they did about it.

Writing the opening this way changes who can help. A backend engineer might know we already detect a broken reference when saving. A designer can ask whether the author would know which step to go back to. Someone who helps customers can say the question was deleted deliberately and the author just needs a way to remove its old rule. All three can contribute before we agree there should even be a panel.

I also put a sentence near the top saying what I need from the reader. “Can the old builder still read a Journey saved with this proposal?” gives the engineer maintaining it something concrete to investigate. “Please review the architecture” could mean an afternoon of work and still leave the most important question unanswered.

## The short version I use

1. **What happened?** Pick one person, their task and the consequence. Include the workaround if there is one. It often explains why the problem has been tolerable until now.
2. **What are we deciding?** Write down the smallest plausible change and another option you seriously considered. Sometimes the other option is improving the docs. Say what each one costs the person using it.
3. **What am I unsure about?** Name the question and ask the person who can answer it. “Would this block someone from saving a working form?” gets me better feedback than “Any thoughts?”
4. **How will we try it?** Say who can try the change first, what would persuade us to continue and what we'd do if we're wrong.

For a small change, a few paragraphs will do. A proposal that changes saved data deserves more room because the person who has to undo it needs a credible plan. I tend to put that technical detail after the scenario so people can contribute without having to read every section.

## What goes in a longer proposal

For a change that touches several teams I usually put a short summary first, then the problem people have today, its cause as far as we understand it, and the options we considered. After that I describe what would change for a customer, what we don't yet know and how we'd roll it out. Implementation details can sit further down. Somebody from Customer Success can question the scenario even if they never get as far as the data model.

I try to give the alternative a fair hearing. For a missing configuration reference, improving the help article is a real option. It costs much less than a panel. Its weakness is that the person who deleted the question may never know there's a reason to open the article. Writing that down tells a reviewer what evidence could change my mind. If they can show authors already look for help at precisely that point, my proposed solution has some work to do.

For small decisions I'll happily do this in a few paragraphs. Take the question of what to do with an unfinished row in a dialog that generates an embed snippet. The options are to include it, discard it or ask the person to complete it. A compact note with an example of the generated result and the reason for our choice is enough. Nobody needs a long design history to work out why the Apply button isn't available yet.

## A proposal can end with a smaller idea

I once worked through the idea of putting a CSS assistant in the Journey design editor. It was quite a lot of product to build for something colleagues needed help with only some of the time. Later, we could give a coding agent our design references and let colleagues use it for the same task. The earlier thinking still helped. We'd already worked out what a good answer had to know about the customer's design.

What survived from the proposal was fairly specific. The person writing the CSS needed to know which design the customer used, which selectors we support, whether an existing stylesheet should be kept and what could already be done in settings. Those questions were useful even after we'd stepped away from my original interface. A colleague built a first version of the skill and I worked on the next. Having a concrete customer request to try against it was worth more than having a mockup of the shelved assistant.

## The documents I write after the decision

My testing runbook has a different reader. I give QA a starting configuration, the actions I'd take and something observable at the end. I especially want a place to collect results I didn't expect. For a missing question, try opening a Journey made before the new check existed, follow the warning, repair it, save and reopen. Can you tell the repair stuck? Getting halfway through writing that sequence has a habit of revealing a state my design forgot.

The release one-pager is for the colleague who has to explain the change to someone else. What's available today? Who gets it first? Does an existing customer need to update anything? A link to the new setting or a short example does more work there than a diagram of the services behind it. I like writing both documents while I can still change the feature. If a colleague can't follow the runbook without me on a call, that may be feedback about the product as much as the document.

I also try to record what would persuade us to revisit a decision. A workaround being occasionally inconvenient is one thing. Colleagues needing the same workaround across several customers is new evidence. Someone reading the document six months later should be able to tell which assumption to challenge without having been in the original discussion.

One small favour I try to do for future me is to go back to the top and write down the decision. Especially if we decide to leave something alone. Months later, there's usually someone quite sensibly asking the same question. It's nice to be able to send them the reasoning and see which part has changed.
