---
# Contentful "notes" fields
title: 'Your Escape Hatch Is a Roadmap: What Custom CSS Requests Taught Me About Product Gaps'
subtitle: 'Custom CSS requests looked like small interruptions. Read as intents, they turned out to be the roadmap.'
slug: 'your-escape-hatch-is-a-roadmap'
tags: ['Product Engineering', 'CSS', 'Design Systems', 'Customer Empathy']
author: 'Adeola Adeyemo'
backdropColor: 'rgba(72, 14, 134, 0.65)'
imageLink: '' # TODO: hero image, see README
imageWidth: null
imageHeight: null
# Publishing context (not Contentful fields)
status: 'draft'
publishOrder: 6
series: 'Building Journeys'
readingTimeMinutes: 4
summary: "Why we shipped custom CSS as an escape hatch for epilot Journeys, and what the steady trickle of CSS requests revealed once it was live. You'll learn to read those requests as intents, ship the common ones as design options backed by design tokens, and treat stable class names as a public API."
metaDescription: 'What a custom CSS escape hatch taught me: read requests as intents, ship the common ones as design tokens, and keep class names stable.'
primaryKeyword: 'custom CSS escape hatch'
keywords:
  [
    'custom css escape hatch',
    'design system escape hatch',
    'handling custom css requests',
    'design tokens for brand theming',
    'no-code theming options',
    'css class names as public api',
    'stable css class names',
    'white label form theming',
    'turning support requests into roadmap',
    'product gaps from feature requests',
  ]
socialHashtags: ['productthinking', 'css', 'designsystems', 'frontend']
audience: 'Product and frontend engineers who own a themeable or no-code product and keep getting asked for custom CSS.'
context: "Draws on custom CSS for epilot Journeys, launched in early 2025 from the author's RFC, and the May 2026 Design Builder release that added more than 40 design options and tokens. It shows product thinking beyond implementation: turning repeated support requests into roadmap decisions and treating documented class names as a contract with customers."
canonicalUrl: 'https://deolaj.com/notes/your-escape-hatch-is-a-roadmap'
crossPost:
  - platform: 'dev.to'
    why: 'Frontend and CSS audience, and the follow-up AI skill post already lives there.'
  - platform: 'LinkedIn Article'
    why: 'The product-thinking angle speaks to product managers and engineering leads.'
relatedNotes: ['two-design-systems-one-design-language', 'write-it-down-first']
reviewChecklist:
  - 'Confirm the May 2026 launch figures: more than 40 new design options and design tokens, and a Design Builder bundle about 83% smaller.'
  - 'Confirm the request counts (seven in the six months before the launch, three in the six months after) and that none since then asked for colors or fonts.'
  - 'Check that the examples of new options (input styles, accent and outline colors, logo placement, button and form control states) match what actually shipped, not just the planning list.'
  - "Confirm it's fine to say publicly that the AI assistant for CSS was proposed and shelved."
---

_For context: I'm a Senior Product Engineer on the Journeys team at epilot, the energy XRM for energy suppliers, grid operators and solution providers in Germany and Austria. Journeys are epilot's no-code builder for the customer-facing flows those companies run on their websites and portals, like signing up for a tariff, requesting a heat pump offer or submitting a meter reading._

Every product with an escape hatch eventually finds out who's climbing through it, and why. Escape hatches are supposed to be quiet. When one gets busy, it's trying to tell you something. This post is about custom CSS for journeys at epilot: why we shipped it, what the requests looked like once it was live, and how I ended up treating those requests as a roadmap instead of a to-do list.

## Why we built the escape hatch

**Journeys** are the guided flows energy companies use to sell tariffs and collect customer data, and they need to look like the customer's brand. Our **Design Builder** handles the common decisions: colors, fonts, logo, corner radius. But brands have a long tail. A second font. A very specific button shape. One step that needs to look different from the rest.

So in early 2025 we launched **custom CSS** (Cascading Style Sheets) for journeys. I wrote the RFC (request for comments) for it. The idea was simple: give customers and their agencies a way to express what the Design Builder couldn't, built on our component library's stable class names and design variables.

```css
/* Simplified example of the CSS customers write */
:root {
  --concorde-primary-color: #0b6e4f;
}

.Concorde-Button__Primary {
  border-radius: 999px;
}
```

The trade-off was clear from day one. Once you document a class name, it's an API (application programming interface). Customers will write against it, and you've promised not to pull it out from under them.

## Then the requests started

After launch, the requests for help came in. Not a flood, just steady. A marketing manager wanted their brand green on every button. An onboarding colleague needed rounded inputs before a go-live demo. Someone wanted the logo bigger and centered.

Each one was small and polite and took barely any time. I'd write the CSS, send it over, move on.

That's the trap. One-off work that's easy to do never looks like a problem. It just quietly becomes part of your week.

## Two ways to make the work go away

My first instinct was to make writing CSS easier. I proposed an AI assistant inside the Design Builder: describe what you want in plain language, get valid CSS and a short explanation of what it does. It got as far as a proof of concept before we shelved it.

Later, an AI skill picked up the long tail and let our Customer Success team generate production-ready CSS themselves. I [wrote about that one separately](https://dev.to/epilot/you-should-skill-it-solving-a-year-old-css-bottleneck-with-an-ai-skill-2ioa), so I won't repeat it here.

But both ideas answered the same question: _how do we write this CSS faster?_ The more useful question was _why does this need CSS at all?_

## Reading requests like a backlog

So I started keeping a list. Not of tickets, of intents. What was the person actually trying to do before they asked for CSS?

"Make the inputs filled instead of outlined." "Headings in our accent color." "A different border when a field is focused." "Hover and selected states that match our website." "Higher contrast, for accessibility."

The CSS isn't the point. It's the sentence the customer said before asking for it. Once I lined those sentences up, the pattern was hard to miss. Most requests were about decisions every brand has an opinion on. And decisions every brand makes belong in the product, not in a stylesheet.

## Shipping the boring version

In May 2026 we shipped more than 40 new design options and design tokens in the Design Builder, covering the things on that list: input styles, accent and outline colors, logo placement, and the states of buttons and form controls. Nothing flashy. Just the knobs people had been asking for, previously phrased as CSS.

We also made the Design Builder bundle about 83% smaller. That sounds like a separate project, but it isn't. If you're adding a lot of options to an editor people tweak and preview over and over, it had better load fast.

There's a trade-off here too. Every option is more interface to design, more combinations to test and another value we have to keep supporting. The way through was to make each option map cleanly onto a **design token**, so the builder and custom CSS speak the same language instead of competing with each other.

## What happened next

In the six months after that launch, custom CSS requests reaching me fell by more than half compared with the six months before: from seven to three. Small numbers, I know. I'm not going to put a chart on it.

The shape matters more than the count. None of the requests since then have asked for colors or fonts. What still needs CSS is layout: arranging a step differently, putting side by side what we stack. That's a real signal too, and a harder one, because layout options are much easier to get wrong than a color picker.

## Escape hatches need maintenance too

Custom CSS isn't going anywhere. Some brand needs will always be one of a kind, and agencies building on top of journeys deserve real control.

But if you let people write CSS against your product, **maintained, stable class names** are the deal. Document them. Deprecate them in public. Never rename one quietly, because somewhere a sign-up page depends on it and nobody will know until it breaks.

An escape hatch is a gift to your users. It's also a gift to you, if you read what comes through it. Those requests weren't interruptions to the roadmap. They _were_ the roadmap, just written in a language I happened to speak.

_What's the escape hatch in your product, and what is it trying to tell you?_
