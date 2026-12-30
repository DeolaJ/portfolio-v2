---
title: I shelved my own AI assistant, and I’m glad I built it
subtitle: How I write proposals so people can disagree while changing course is still cheap.
slug: write-it-down-first
publishedAt: '2026-11-26'
author: Adeola Adeyemo
series: How I Work
tags:
  - AI
  - Writing
  - Product Engineering
  - Engineering Culture
imageLink: /notes/covers/write-it-down-first.webp
imageAlt: A sheet of tracing paper shows an alternative doorway over an architectural sketch.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I built a working AI assistant, wrote the proposal for putting it in our product, and then we shelved it. I'm still glad I did all of it.

The problem was real. Customers wanted to adjust how their Journeys looked (Journeys are the step-by-step online services energy suppliers build with epilot), and many of those questions ended up with engineers. My idea was an assistant inside our editor that would write the styling code for them.

When we reviewed it, the question changed. A new assistant meant a new interface to design, run and pay for. The immediate need was smaller: could the colleagues already answering those requests get a reliable answer without waiting for an engineer?

Later, a colleague built a skill for that job (a set of instructions and reference material an AI loads for one kind of task), and I worked on the next version. The examples from my proposal still applied. As I wrote [at the time](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa): a year earlier the answer looked like a separate product, and now it was a Markdown file, a plain text document.

## Why I write proposals

We call them RFCs, short for request for comments. I write one when someone else knows part of the problem better than I do.

How I open it changes who can help. When we planned checks that warn people about mistakes in their Journeys, I could have started with a design for a panel. Instead I described a person deleting a question while a rule still depended on it. An engineer might know we already catch that somewhere. A designer can ask whether the author would know where to go. Someone in Customer Success can tell me whether they've seen it happen.

## What goes in

1. **What happened?** One person, their task and the consequence. Include the workaround, because it often explains why nobody has fixed it yet.
2. **What are we deciding?** The smallest useful change, plus one other option you seriously considered. Say what each costs the person using it.
3. **What am I unsure about?** Name the question and ask the person who can answer it. “Would this stop someone from saving?” gets better feedback than “Any thoughts?”
4. **How will we try it?** Who goes first, what would persuade us to continue and what we do if we're wrong.

A small change needs a few paragraphs. Something that touches several teams or changes saved data deserves more, because the person who has to undo it needs a credible plan.

## Put the decision at the top

Once the discussion is over, I write what we decided and what would make us revisit it. For the assistant, “shelved” was worth recording. The next person could see what we had decided against and which customer need was still open.

That beats hunting for the last reply in an old thread.
