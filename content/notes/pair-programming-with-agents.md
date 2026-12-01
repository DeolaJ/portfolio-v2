---
# Contentful "notes" fields
title: 'Pair Programming With Agents: How AI Changed My Work as a Product Engineer'
subtitle: 'What I actually use AI coding agents for, and the habits that keep me from shipping confident nonsense.'
slug: 'pair-programming-with-agents'
tags: ['AI', 'Product Engineering', 'Developer Experience', 'Engineering Culture']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 4
series: 'How I Work'
readingTimeMinutes: 5
summary: "A product engineer's grounded look at working with AI coding agents every day: exploring unfamiliar services, drafting merge requests and tests, and doing research. You learn why the agent works best as a pair programmer with you as the navigator, why better context beats a bigger model, and the review habits that keep fluent output from being mistaken for correct output."
metaDescription: 'AI pair programming in practice: how I use coding agents as a product engineer, why context beats a bigger model, and the review habits I keep.'
primaryKeyword: 'ai pair programming'
keywords:
  [
    'ai pair programming',
    'ai coding agents',
    'pair programming with ai',
    'claude code workflow',
    'reviewing ai generated code',
    'code review habits for ai',
    'product engineer ai workflow',
    'context engineering for coding agents',
    'claude code skills',
    'human in the loop ai',
    'using ai as a software engineer',
  ]
socialHashtags: ['AI', 'productengineering', 'softwareengineering', 'devtools']
audience: 'Software and product engineers who use, or are about to start using, AI coding agents in their day-to-day work.'
context: "Draws on daily use of AI coding agents on epilot's Journeys team, including rebuilding a Custom CSS skill that turns brand requests into CSS built on design tokens and maintained class names. It matters because it shows a review-first way to adopt AI in product engineering: practical about the speedup, honest about where judgment still has to come from a person."
canonicalUrl: 'https://deolaj.com/notes/pair-programming-with-agents'
crossPost:
  - platform: 'dev.to'
    why: 'Developer audience that uses coding agents daily, and the linked Custom CSS skill story already lives there.'
  - platform: 'LinkedIn Article'
    why: 'Reaches engineering leads deciding how their teams should adopt AI agents.'
relatedNotes: ['ship-the-whole-thing', 'write-it-down-first', 'your-escape-hatch-is-a-roadmap']
reviewChecklist:
  - 'Confirm naming Claude Code is fine for the public version, and that the daily uses listed match your current setup.'
  - 'Confirm the tracking-bug anecdote is fine to share in this generic form.'
  - 'Decide how the colleague who built the first version of the Custom CSS skill would like to be credited.'
  - 'Confirm "Every change gets reviewed, by me first and then by a teammate" matches how your team actually works.'
---

_For context: I'm a Senior Product Engineer at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria._

Every few months someone announces that AI will replace engineers, and every few months I go back to work and review, line by line, a merge request an agent drafted for me. Both can't be completely true. I use AI coding agents every day as a product engineer at epilot, and the honest picture is less dramatic and more interesting than the headlines. This post covers what I actually use them for, what's changed about how I work, and the habits that keep me from shipping confident nonsense.

## What a normal day looks like

My main tool is Claude Code, an AI coding agent that runs in the terminal next to the codebase. It reads files, runs commands and proposes changes. I decide what stays.

Most days, I use it for three kinds of work:

- **Exploring unfamiliar services.** Journeys touch a lot of the platform. When I need to know where an event comes from or how another team's service handles a field, I ask the agent to trace it and point me to the files. Then I read them myself.
- **First drafts.** Merge requests (MRs), tests and documentation. A first draft is the hardest part to start and the easiest part to delegate.
- **Research.** Pulling together what we know about a problem from tickets, docs and data, so I walk into a design discussion with context instead of guesses.

Every change gets reviewed, by me first and then by a teammate, the same as any other code. That part hasn't changed, and I don't think it should.

## Why I think of it as pair programming

In classic pair programming, one person drives and the other navigates. The driver types. The navigator thinks about direction, spots mistakes and asks _wait, why are we doing it this way?_

Working with an agent feels a lot like that, with me as the navigator. The agent is fast, tireless and never embarrassed to try something. It's also occasionally, confidently wrong, and it won't always tell you when it's guessing. My job is to set the direction, keep the context straight and notice when we're heading somewhere we shouldn't.

That's a different skill from writing code, and it took me a while to get comfortable with it. I still write plenty of code by hand. But more of my day now goes into deciding, reading and correcting.

## The magic isn't the model

My clearest lesson came from a small, very specific problem. Customers can style their journeys with custom CSS, which gives them a lot of freedom. It also means someone has to translate _make it look like our brand_ into CSS that uses the right design tokens, targets class names we actually maintain, and still works after the next release.

Ask a general-purpose model to do that cold and you'll get CSS that looks plausible. It will happily target whatever class names it finds in the page, including ones that can change without notice. Technically CSS, practically a future support ticket.

So instead of reaching for a bigger model, we gave it better context. A colleague built the first version of a Custom CSS skill: a set of instructions and references a coding agent loads when the task matches. I rebuilt it as v2. It works from our docs, the design tokens and the list of maintained class names, asks a few preflight questions (which design, is there existing CSS, merge or replace), and checks basics like contrast and focus visibility before handing back paste-ready CSS. I wrote up the full story in [You Should Skill It](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa), so I won't repeat it here.

The takeaway I keep coming back to: the magic isn't the model. It's the framing. The same model with the right context, constraints and examples goes from _impressive demo_ to _something a colleague can actually rely on_.

## Cheap to try, expensive to trust

AI has made trying things almost free. I can sketch several approaches to a problem in the time one used to take, throw most of them away and keep the one that reads best. That has genuinely changed how I prototype.

But the cost didn't disappear. It moved. When generating code is cheap, the bottleneck becomes judgment. Is this the right approach? Is it correct? Will it still make sense to the next person who reads it? Review is now one of the most important parts of my job, not a formality at the end of it.

A few habits help:

- Keep changes small enough to actually review. A huge AI-generated diff is still a huge diff.
- Read the tests first, and check that they test behavior, not just that the code runs.
- Ask the agent to explain its choices. If the explanation is vague, the code usually is too.

## Check the numbers yourself

Agents are excellent at making things sound finished. That's useful for drafts and risky for facts.

I learned this one the slightly embarrassing way. Some usage numbers once looked great, right up until it turned out a tracking bug was hiding part of the traffic. No amount of polished analysis on top would have caught that, because the problem sat underneath it. Now, whenever a number is going to shape a decision, I go to the source and check how it was counted before I repeat it to anyone.

Fluent isn't the same as true.

## Humans stay in the loop

Anything a customer will see gets a human in the loop: copy, documentation, replies, and CSS someone is about to paste into a live journey. The Custom CSS skill hands back paste-ready CSS, but a person still pastes it, looks at the result and decides whether it's right.

That isn't distrust of the tool. It's accountability. When something reaches a customer, a person should be able to say _I checked this_. An agent can draft the message or the change. A person decides to send it.

## What actually changed

Less time typing, more time deciding. More writing, too: the clearer I am about what I want, whether in a prompt, a skill or a design document, the better the result. In a funny way, AI made the old fundamentals matter more. Understanding the problem, explaining it clearly and reviewing carefully were always the job. Now they're most of it.

I don't think agents make engineers less necessary. I think they make the hard parts of engineering harder to hide from: judgment, taste and responsibility. That's a change I'm happy with, even on the days it means reading more code than I write.

_How has working with AI changed what you spend your day on?_
