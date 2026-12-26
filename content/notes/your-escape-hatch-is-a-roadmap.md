---
title: What customers were really asking for when they asked for CSS
subtitle: How requests for filled inputs, focus colours and buttons changed the settings we offered in Design Builder.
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

I shipped custom CSS so agencies could style our forms. I didn't see coming how often I'd be the one writing it 😅

It was part of the Journey redesign at epilot, where I'm a Senior Product Engineer. Energy suppliers were putting our forms on their websites, and their agencies wanted control over things like a product tile, a button or the colours in dark mode. Perfectly reasonable things to want from an embed.

And I like CSS. Someone wants filled inputs instead of outlined ones, I know the selector, I send a snippet and get back to my day. It's quite possible that neither of us asks why they needed an engineer to do it.

## First, what can people rely on?

Inspect a button in a browser and you'll find several selectors that happen to work. We had to pick the class names and design variables we intended to maintain. Otherwise we'd be giving customers the freedom to style a form and taking it back the moment we rearranged a component.

Here's an illustrative example.

```css
/* Simplified example of the CSS customers write */
:root {
  --concorde-primary-color: #0b6e4f;
  --concorde-primary-color-rgb: 11, 110, 79;
}

.Concorde-Button__Primary {
  border-radius: 999px;
}
```

The first block changes much more than the button in today's screenshot. The second only rounds primary buttons. Before sending either, I want to know which one the person means, and whether there's already CSS on the design. A fix that looks right in my empty test design can still undo an agency's work.

## Reading requests differently

Take a request to centre a logo. In CSS terms, I ask which container owns the alignment. In the person's terms, they're saying “I'd like to choose where my logo goes”. A design setting answers that for the next person too, including the one who'd never think to ask us for a selector.

So I started grouping requests by the choice people were trying to make. Input appearance, focus colours and button states kept coming up. We added design options for those and mapped them to the same variables the components read. That last bit matters: if an agency sets a colour one way and the builder sets it another, both need to know which one wins.

I also started keeping the person's own words. A question about a border might mean the input looks wrong. It might mean they can't tell which field has focus when they tab through. I can send a border selector to both and still miss what one of them needed.

## Not everything should be a switch

“Put these two fields next to each other on desktop, except on this one step” is a conversation about layout, reading order and mobile. A checkbox can't answer that.

Every option also has a cost. Someone has to name it, pick a default for designs that already exist and check how it combines with the others.

My rule of thumb is to ask who will change it six months from now. If it's someone updating company colours in the builder, they should be able to see the value, try another and undo it. If it's an agency with a very particular layout, a supported selector gives them more control than a simplified setting ever would.

There's still a place for custom code. A colleague built the first version of a CSS skill and I worked on its successor, so Customer Success can handle some of those requests directly. The better question comes before that: should the next customer have to write any CSS at all?
