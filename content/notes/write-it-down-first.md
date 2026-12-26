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

I wrote a proposal for a CSS assistant inside Journey Builder. We shelved it. I'm still glad I wrote it.

I'm a Senior Product Engineer at epilot, and the proposal had what I thought it needed: a problem I could describe, examples of customers asking for help and an idea for where the assistant should live.

The customers asking for CSS had usually done a reasonable thing first. They'd looked at what the design editor could do, found a detail they couldn't get right and asked a colleague. An assistant in the editor meant designing and maintaining a whole new interface for them.

When we reviewed it, the immediate need turned out to be smaller. Could the colleagues already answering those requests get a reliable answer without waiting for an engineer?

The work wasn't wasted. Later, a colleague built a skill for that job and I worked on the next version. The examples from the proposal still applied, and by then we had real requests to try it against. I've [written about that skill](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa) if you want the implementation.

## Why I write them

An RFC is a request for comments. I write one when someone else knows part of the problem better than I do.

How I open it changes who can help. For our Journey Builder checks, I could have started with the design of an issues panel. Instead I described a person deleting a question and leaving a rule pointing at it. A backend engineer might know we already catch that on save. A designer can ask whether the author would know where to go. Someone in Customer Success can tell me whether they've seen it happen.

## What goes in

1. **What happened?** One person, their task and the consequence. Include the workaround, because it often explains why the problem has been tolerable until now.
2. **What are we deciding?** The smallest plausible change, plus one other option you seriously considered. Say what each costs the person using it.
3. **What am I unsure about?** Name the question and ask the person who can answer it. “Would this block someone from saving a working form?” gets better feedback than “Any thoughts?”
4. **How will we try it?** Who goes first, what would persuade us to continue and what we do if we're wrong.

A small change needs a few paragraphs. Something that touches several teams or changes saved data deserves more, because the person who has to undo it needs a credible plan.

## Give the other option a fair go

For that missing question, improving the help article is a real option. It costs much less than a new panel. Its weakness is that the person who deleted the question may never know there's a reason to open it.

Writing that down tells a reviewer what would change my mind. If they can show authors already look for help at exactly that point, my solution has some work to do.

## Put the decision at the top

Once the discussion is over, I go back and write what we decided, and what would make us revisit it. One awkward workaround is one thing. Colleagues needing the same one across several customers is new evidence.

For the CSS assistant, “shelved” was worth writing down. The next person could see what we'd decided against and which customer need was still open. That beats hunting for the last reply in an old thread.
