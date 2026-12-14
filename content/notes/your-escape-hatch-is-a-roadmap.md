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

I like CSS, so being asked for a little CSS rarely feels like an interruption. Someone wants the inputs filled instead of outlined. I know which selector to use. I can send a snippet and get back to my day. The person gets their design, I get the satisfaction of fixing something, and it's quite possible that neither of us asks why they needed an engineer to do it.

I shipped custom CSS as part of the Journey redesign at epilot. Energy suppliers were putting our forms on their websites, and their agencies wanted control over things like a product tile, a button or the colours in dark mode. I wrote the proposal because those were perfectly reasonable things to want from an embed. What I didn't anticipate was how often the person who ended up writing the CSS would be me.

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

## What people wanted to change

Take a request to centre a logo. In CSS terms I might start by asking which container owns the alignment. In the builder's terms, the person is saying “I'd like to choose where my logo goes”. A design setting deals with that request for the next person too, including the one who would never think to ask us for a selector.

I started grouping requests by the choice people were trying to make. Input appearance, focus colours and button states kept coming up. We added design options for those kinds of decisions and mapped them to the same variables the components read. That last bit matters. If an agency sets a colour one way and a builder sets it another, both need to understand which colour will actually appear.

I started keeping the words that described the problem. Someone asking about a border might mean the input looks wrong all the time. They might mean it's hard to tell which field has focus when they tab through the form. I can send a border selector in response to either request and still miss what one of those people needed.

Take the focus colour. A setting needs a name an author can recognise, a preview that actually shows the focused state, and a value the component uses when it receives focus. I'd try it with a keyboard, on a light background and in the dark theme. I'd then return to an existing design that hasn't chosen the new option. If the default makes its focus indicator disappear, we've made life harder for somebody who never asked for the feature in the first place.

## What belongs in Design Builder?

I wouldn't turn every request into a switch. A global button colour has a clear meaning across a Journey. “Put these two fields next to each other on desktop, except on this one step” needs a conversation about layout, reading order and mobile behaviour. An extra checkbox is a very small picture of that problem.

There is a cost to adding an option too. Someone has to name it, decide what the default should be for designs that already exist and check how it combines with the other settings. Mapping each control to the same design token the components already read helped us make that manageable. It also gave an agency somewhere familiar to look when a stylesheet overrode what they had just changed in the editor.

## Who makes the next change?

There was still a place for custom code. A colleague built the first version of a CSS skill and I worked on its successor so our Customer Success team could handle some of those requests directly. I go into that part in [my post on how the skill works](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa). Here I care about a slightly different decision. Should the next customer with this request have to write any CSS at all?

When deciding between a setting and a snippet, I ask who will change it six months from now. If it's someone updating their company colours in the builder, they should be able to see the current value, try another and revert it. If it's an agency arranging a very particular branded layout, they may already have their own stylesheet, review process and opinion about breakpoints. A supported selector gives them more control than a simplified setting ever would.

The test I like after releasing an option is to give the original task back to someone who asked about it. Can they find the setting in the builder, see what it changes and get their old design back? If they still ask for the selector, I'd want to know why. Maybe we picked the wrong name. Maybe the option changes every button and they only need one. Either answer is more useful than counting how many controls we've added to a settings page.

I still enjoy getting a screenshot and figuring out the CSS for it. The difference now is that I keep the original request alongside the answer. The next time somebody wants filled inputs or a different focus colour, I'd like the colleague helping them to be able to open Design Builder and show them where to change it themselves.
