---
title: The field name I should never have used as an ID
subtitle: How we let people rename a Journey block without breaking the website that prefills it.
slug: never-key-on-a-label
publishedAt: '2026-12-01'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Integrations
  - No-Code
  - APIs
  - Developer Experience
imageLink: /notes/covers/never-key-on-a-label.webp
imageAlt: A paper label rests beside the metal label holder on a card catalogue drawer.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Consider a supplier's website that collects your address and passes it into an epilot Journey. You see the address already filled in and carry on. Later, someone tidies up the form and renames the block from “Address” to “Delivery address”. It still looks right in preview. The next person to visit the website has to type their address twice.

The older way of prefilling a Journey used a block name inside a list ordered by step. Changing either one could disconnect the website from the field. The author of the form had done an entirely reasonable bit of editing. There was no reason for them to know an agency had used that wording in a snippet on another website.

## An idea I changed my mind about

When I wrote the proposal, I didn't particularly want developers copying long IDs into their code. My first idea was to let the Journey author give a block a readable integration name. That sounded nicer until I considered the work I was handing to the person building the form. They'd have another name to choose, another name to keep unique and another rename decision to understand.

The blocks already had IDs. What if we made it unnecessary to type them? We used stable block IDs and added a tool to Journey Builder that lets someone select the block, enter a sample value and copy the options. Here's the shape the website gets, with an illustrative address block ID.

```js
const options = {
  initialState: {
    'f51df730-74e1-482e-b337-be3782891cad': { city: 'Berlin' },
  },
};
```

An editor can rename that block or move it to another step and the reference still points to it. If they delete the block and create a new one, that's a different field and the integration needs a new reference. That distinction is worth spelling out in the docs.

![Journey Builder shows a block selection above the generated data injection configuration.](/notes/figures/prefill-builder.webp)

_The prefill builder, shown in the [epilot SDK walkthrough](https://docs.epilot.io/docs/journeys/sdk/)._

## Try the edit the other person will make

We kept the older form of data injection working for existing embeds. For the new one, a useful acceptance test is to prefill the address, rename the block, move it, and open the _same_ embed again. It's a small sequence, but it tests the promise the agency and the Journey author are both relying on.

I still like readable integration code. In this case putting the readable names in the builder gives the person doing the setup a better experience, while the ID does its quiet job on the website. The [Journey Embed SDK guide](https://docs.epilot.io/docs/journeys/sdk/) has the full configuration and shows where to generate it.
