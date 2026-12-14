---
title: How I work with a coding agent
subtitle: The CSS question that taught me what to give an agent before asking it to write code.
slug: pair-programming-with-agents
publishedAt: '2026-11-19'
author: Adeola Adeyemo
series: How I Work
tags:
  - AI
  - Product Engineering
  - Developer Experience
  - Engineering Culture
imageLink: /notes/covers/pair-programming-with-agents.webp
imageAlt: Blue and graphite pencils meet over a drawing on tracing paper.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I use Claude Code for a good bit of my engineering work. One of the best examples I have of when it's useful is a stream of very small CSS requests. Someone at epilot would send me a screenshot of a Journey and ask how to make a button green. I usually knew the answer. Teaching an agent to give a colleague an answer they could actually use took a bit more work.

Custom styling in epilot Journeys is a good example of how I use these tools now. We have documented class names, design variables and different versions of the Journey design. A colleague in Customer Success knows what appearance the customer wants. I know which parts of the component we support styling. A useful assistant needs access to that second bit of knowledge.

## The questions before the CSS

A colleague built the first version of a skill for writing Journey CSS. I rebuilt it for the second version. We worked in the questions I'd ask if somebody sent me the request directly. Which design are you on? Is there a stylesheet in place already? If you send me a brand reference, do you want its colour scheme or just the shape of this one button?

Take the green button again. If the primary colour is already a design setting, changing the setting is easier for the customer to maintain. If only one button needs a different treatment, a global rule could change every step. Both are plausible interpretations of “make this button green”. Faster generation wouldn't help me choose between them.

I gave the skill our token and class references and a template Journey containing most of the blocks we support. It could inspect the actual page before suggesting a selector. We tried a browser integration that wasn't reliable enough for the job and ended up inspecting it with a headless browser. I wrote about that setup and an example involving rounded buttons and toggle groups in [the epilot engineering post](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa).

For the CSS work the difference between a current selector and an incidental one is quite important. The browser can show both on exactly the same button. One is a class we've documented so agencies can keep using it. The other might change when a component is rebuilt. CSS targeting either could look correct today. Only the first is a sensible answer to hand to someone who will paste it into a live Journey and leave it there.

That's why I like giving an agent a small set of real options. It can recommend a design setting, use a documented class, or explain that the requested part doesn't currently have a supported hook. That third answer is valuable! If the only acceptable output is a stylesheet, we've more or less asked it to invent a selector when it runs out of good choices. A colleague getting an honest limitation can take it to the team that owns the component.

## What I ask for before a patch

I use a similar approach when I'm working in unfamiliar code. I'll ask an agent to follow the path from a setting in the builder to the component that reads it. Then I'll open those files. Seeing the path saves me time, and reading it usually gives me a better next question than asking for the implementation straight away.

When a patch is ready, I like to try one thing outside the example I gave it. For CSS, that could be tabbing to the button or trying the customer's existing theme. For a saved configuration, it could be opening something created by the previous version. The agent had my example in front of it. The person using the product will have their own.

## Reviewing the result

I find it easier to review a generated change when I've decided what I expect to stay working. If I've already reproduced a bug, I'll give the agent the failing steps and ask it to write a test first. I run that test against the version with the bug. If it passes there too, we have a much smaller problem to untangle than an entire implementation whose tests happen to be green.

I still read the tests first on a generated patch. Say the task is “keep a customer's custom button style when they open the editor again”. A test that creates a new design and sees a green button hasn't covered the problem. I'd want a design saved by the earlier editor, a change to an unrelated setting, and a second visit. If a patch makes the example pass by applying the green style to every button, one look at the diff should be enough to send it back. Having the behaviour written down gives me something precise to review it against.

There's a practical limit to how much of this I'll ask for at once. Generating changes across five packages is quick. Reading the call sites, checking the assumptions and explaining the result to another engineer still takes an afternoon. I get better results when I can describe the next change and its acceptance check in the same paragraph. The agent can help trace the rest without turning all of it into a patch.

## Using an agent for research

I also use agents to bring together tickets, docs and figures before a design discussion. One reason I check the source for any number I plan to share is [something that happened on call](/notes/notes-from-the-on-call-rotation). Our embed adoption figures looked encouraging while one source had stopped sending visits. An agent handed that chart could write a perfectly coherent explanation for a change that never happened.

The question I give it now is quite specific. Find where each event is recorded and show me what has to happen for it to count. Then I can try one of those paths myself. If we're counting page opens, I can't use the answer to tell a colleague how many people finished a Journey. I'd rather discover that while reading the instrumentation than halfway through presenting the numbers.

With something a customer will see, I keep a person at the end of the workflow. For the CSS helper that means a colleague tries the result on the right design and decides whether it reflects the request. For code it means I can explain the change to a reviewer in my own words. If the only explanation I have is the one the agent supplied, I probably have a little more reading to do.

I still enjoy writing code by hand. What I particularly appreciate about working this way is that colleagues can now answer some questions without waiting for me to fit a small CSS request between two larger jobs. That's a better measure of the tool's value to me than counting how many lines it wrote.
