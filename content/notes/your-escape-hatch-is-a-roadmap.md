---
title: What customers were really asking for when they asked for CSS
subtitle: How a few ordinary styling requests changed the options we put in Journey Builder.
slug: your-escape-hatch-is-a-roadmap
publishedAt: '2026-11-23'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Product Engineering
  - CSS
  - Design Systems
  - Customer Empathy
imageLink: /notes/covers/your-escape-hatch-is-a-roadmap.webp
imageAlt: A neatly sewn pocket sits beside a hand repair on a worn blue work jacket.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I like CSS, so being asked for a little CSS rarely feels like an interruption. Someone wants the inputs filled instead of outlined. I know which selector to use. I can send a snippet and get back to my day. The person gets their design, I get the satisfaction of fixing something, and it's quite possible that neither of us asks why they needed an engineer to do it.

At epilot, I wrote the proposal for custom CSS in Journeys. Energy suppliers embed these forms on their own websites, and agencies sometimes need to do something quite particular to one brand. Supporting that made sense. But once people started using it, the requests coming back to us were interesting in their own right.

## Reading the request without the implementation

Take a request to centre a logo. In CSS terms I might start by asking which container owns the alignment. In the builder's terms, the person is saying “I'd like to choose where my logo goes”. A design setting deals with that request for the next person too, including the one who would never think to ask us for a selector.

I started grouping requests by the choice people were trying to make. Input appearance, focus colours and button states kept coming up. We added design options for those kinds of decisions and mapped them to the same variables the components read. That last bit matters. If an agency sets a colour one way and a builder sets it another, both need to understand which colour will actually appear.

## How many settings would you add?

I wouldn't turn every request into a switch. A global button colour has a clear meaning across a Journey. “Put these two fields next to each other on desktop, except on this one step” needs a conversation about layout, reading order and mobile behaviour. An extra checkbox is a very small picture of that problem.

There's a cost on the CSS side too. As soon as we document a class name, somebody can ship a site that depends on it. I have to remember that when I'm tempted to clean up component markup. I want the agency that invested in the unusual layout to keep the control we gave them.

I still help with the occasional snippet. The habit I've changed is keeping the request in the customer's own words before I write the CSS. When several people need the same thing, it's much easier to see what belongs in the editor. For the requests that genuinely need custom code, we also [gave our colleagues a way to write it themselves](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa).
