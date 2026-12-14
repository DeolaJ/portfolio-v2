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

## The short version I use

1. **What happened?** Pick one person, their task and the consequence. Include the workaround if there is one. It often explains why the problem has been tolerable until now.
2. **What are we deciding?** Write down the smallest plausible change and another option you seriously considered. Sometimes the other option is improving the docs. Say what each one costs the person using it.
3. **What am I unsure about?** Name the question and ask the person who can answer it. “Would this block someone from saving a working form?” gets me better feedback than “Any thoughts?”
4. **How will we try it?** Say who can try the change first, what would persuade us to continue and what we'd do if we're wrong.

For a small change, a few paragraphs will do. A proposal that changes saved data deserves more room because the person who has to undo it needs a credible plan. I tend to put that technical detail after the scenario so people can contribute without having to read every section.

## A proposal can end with a smaller idea

I once worked through the idea of putting a CSS assistant in the Journey design editor. It was quite a lot of product to build for something colleagues needed help with only some of the time. Later, we could give a coding agent our design references and let colleagues use it for the same task. The earlier thinking still helped. We'd already worked out what a good answer had to know about the customer's design.

One small favour I try to do for future me is to go back to the top and write down the decision. Especially if we decide to leave something alone. Months later, there's usually someone quite sensibly asking the same question. It's nice to be able to send them the reasoning and see which part has changed.
