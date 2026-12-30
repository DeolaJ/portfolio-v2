---
title: The small requests that became product settings
subtitle: How a stream of styling questions turned into choices customers can make themselves.
slug: your-escape-hatch-is-a-roadmap
publishedAt: '2026-11-23'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Developer Experience
  - Product Engineering
  - Design Systems
  - Customer Empathy
imageLink: /notes/covers/your-escape-hatch-is-a-roadmap.webp
imageAlt: A neatly sewn pocket sits beside a hand repair on a worn blue work jacket.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

I gave customers a way to style anything they liked. I didn't see coming how often I'd be the one doing it for them 😅

It was part of the redesign of epilot Journeys, the step-by-step online services energy suppliers put on their websites. Their agencies wanted control over things like a product card, a button or the colours in dark mode. So we added custom CSS: a box where you write your own code to change how things look. It's an escape hatch for anything our settings don't cover.

The requests were easy to answer. Someone wants a different input style, I send a few lines of code and get back to my day. It's quite possible that neither of us asks why they needed an engineer at all.

## Promise only what you can keep

The first product decision was what people could safely rely on. There are many ways to target a button in code, and most of them break the next time an engineer rearranges something. We picked a set of names and design settings that we committed to maintaining. Otherwise we would be giving customers freedom and quietly taking it back later.

## Listen for the choice, not the code

Take a request to centre a logo. As an engineer, I start thinking about which container controls the alignment. The person is saying something simpler: “I'd like to choose where my logo goes.” A setting answers that for the next person too, including the one who would never think to ask us.

So I started grouping requests by the choice people were trying to make. How inputs look, which colour shows the selected field and how buttons behave kept coming up. We turned those into design options anyone can change in the editor.

I also kept the person's own words. A question about a border might mean the input looks wrong. It might mean they can't tell which field they're on when using a keyboard. The same code answers both and still misses what one of them needed.

## Not everything should be a switch

“Put these two fields side by side on desktop, except on this one step” is a conversation about layout and mobile screens, and a checkbox won't settle it. Every option also has a cost: someone has to name it, pick a sensible default for existing customers and check how it works with the others.

My question is who will change it six months from now. If it's someone updating company colours, they should see the value, try another and undo it. If it's an agency with a very particular layout, code gives them more control than a simplified setting would.

For the requests that still need code, a colleague built an AI skill and I worked on its successor, so Customer Success can handle some of them directly. The better question comes first, though: should the next customer need code at all?

I still enjoy solving these by hand. The difference is that I now keep the original request next to the answer, because it tells us what to build next.
