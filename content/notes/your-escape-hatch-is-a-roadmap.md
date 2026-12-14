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

A useful part of the original CSS proposal was deciding what an agency could rely on. Inspect a button in a browser and you'll usually find several selectors that happen to work. We needed to identify the class names and design variables we intended to maintain. Otherwise we'd be selling customers the freedom to style a form and taking that freedom back as soon as we rearranged the component.

Here's an illustrative stylesheet. One choice goes on the design as a whole. The other reaches a particular kind of button.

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

The [Concorde token reference](https://docs.epilot.io/docs/ui-design/concorde-design-tokens/) pairs the primary colour with its RGB value for translucent states. The button class comes from our [supported CSS examples](https://docs.epilot.io/docs/journeys/custom-css/).

Those two choices lead to different conversations. Changing the primary colour is likely to affect much more than the button in today's screenshot. Rounding just the primary button has a narrower meaning. Before sending either snippet I'd want to know if the person wants the change throughout the Journey and whether there's already CSS on the design. A solution that looks right in my empty test design can still undo an agency's work.

## Reading the request without the implementation

Take a request to centre a logo. In CSS terms I might start by asking which container owns the alignment. In the builder's terms, the person is saying “I'd like to choose where my logo goes”. A design setting deals with that request for the next person too, including the one who would never think to ask us for a selector.

I started grouping requests by the choice people were trying to make. Input appearance, focus colours and button states kept coming up. We added design options for those kinds of decisions and mapped them to the same variables the components read. That last bit matters. If an agency sets a colour one way and a builder sets it another, both need to understand which colour will actually appear.

It helped to write down the requests without their suggested selectors. “I want to know which field I'm typing in.” “Our buttons look right until you hover.” “The logo sits in the wrong place on our sign-up page.” The first two say something about component states. Grouping them under “colours” alone misses what the person wants to be able to see when they interact.

Take the focus colour. A setting needs a name an author can recognise, a preview that actually shows the focused state, and a value the component uses when it receives focus. I'd try it with a keyboard, on a light background and in the dark theme. I'd then return to an existing design that hasn't chosen the new option. If the default makes its focus indicator disappear, we've made life harder for somebody who never asked for the feature in the first place.

## How many settings would you add?

I wouldn't turn every request into a switch. A global button colour has a clear meaning across a Journey. “Put these two fields next to each other on desktop, except on this one step” needs a conversation about layout, reading order and mobile behaviour. An extra checkbox is a very small picture of that problem.

There's a cost on the CSS side too. As soon as we document a class name, somebody can ship a site that depends on it. I have to remember that when I'm tempted to clean up component markup. I want the agency that invested in the unusual layout to keep the control we gave them.

## Who gets to maintain the answer?

My first thought when the requests kept coming was to make producing CSS easier. I explored an assistant in the editor. Later a colleague built a first version of a CSS skill, and I worked on the next version with the design references and selectors it needed. That's useful for a genuinely unusual brand treatment. For a repeated request, a faster way to write the same snippet still leaves each customer with some CSS to maintain.

When deciding between a setting and a snippet, I ask who will change it six months from now. If it's someone updating their company colours in the builder, they should be able to see the current value, try another and revert it. If it's an agency arranging a very particular branded layout, they may already have their own stylesheet, review process and opinion about breakpoints. A supported selector gives them more control than a simplified setting ever would.

The test I like after releasing an option is to give the original task back to someone who asked about it. Can they find the setting in the builder, see what it changes and get their old design back? If they still ask for the selector, I'd want to know why. Maybe we picked the wrong name. Maybe the option changes every button and they only need one. Either answer is more useful than counting how many controls we've added to a settings page.

I still help with the occasional snippet. The habit I've changed is keeping the request in the customer's own words before I write the CSS. When several people need the same thing, it's much easier to see what belongs in the editor. For the requests that genuinely need custom code, we also [gave our colleagues a way to write it themselves](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa).
