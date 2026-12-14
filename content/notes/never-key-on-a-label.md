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

Here is a simplified example of what a website might have sent in the older format. The blank object is there because a position in the list corresponds to a step.

```typescript
const legacyOptions = {
  initialStepIndex: 2,
  initialState: [
    {},
    { 'Persönliche Informationen': { firstName: 'Jane', email: 'jane@example.com' } },
    { Adresse: { city: 'Berlin', zipCode: '10115' } },
  ],
};
```

Read it first as the developer doing the installation. You can see the city, the contact fields and a familiar label. Now read it as the person who owns the Journey, three months later. There's nothing in the builder telling you that an empty object on an agency's website is waiting for you to keep the first step in exactly the same place. If you move the address earlier so people can check service availability sooner, the website still sends the old list.

The failure is remarkably polite. The form can still open, show the right address field and accept a value. The person most likely to notice is the household that has just entered its address on the preceding page. It's a good example of why “the embed loaded” is a weak test for an integration.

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

## Generating the snippet is part of the design

We grouped the blocks by step in the configurator. The builder can show the friendly title and field names the author recognises, while the generated snippet can use an ID the author never needs to memorise. We derive the available fields from the block's value schema. Otherwise adding a field to a block would also require somebody to remember an entirely separate list in the embed tool.

Types matter here. An address is an object with named fields. A single-choice block expects one of its configured options. A yes-or-no question may need the boolean `false`. Turning everything into a text box and quoting the result looks fine in a generated snippet until a downstream rule compares a boolean with the string `"false"`. Matching the control to the block lets someone select an existing option or a date and copy a value of the right shape.

There is a tiny interaction in this tool that I like. If you've chosen a block and typed its value, but haven't added the row yet, Apply asks you to finish that row. Silently throwing it away would produce valid-looking code with an entire field missing. Silently including it would make a half-finished thought part of the integration. A hint while you're still in the dialog is cheaper than debugging either result on your website.

## What about existing installations?

A working website shouldn't need an emergency change because we've given new integrations a better format. The runtime can distinguish the array in the older example from the object in the newer one. A website using the older form can keep sending it. A new installation can use the stable block ID, and a stable step ID when it needs to start somewhere other than the first step. Changing the visible step title then carries the same freedom as changing a field label.

I'd do the migration with one real example before converting a whole installation. Keep a copy of the old options, generate the new ones for the same values, and try them against the same published Journey. Does the person arrive on the expected step? Is the value actually present when they continue? With an address, I'd check a later step that uses the postcode too. Seeing “Berlin” in one text field isn't evidence that every consumer got the address object it expects.

The distinction matters for read-only fields as well. Suppose the website sends a city it already knows and the form should show it without asking the customer to change it. Prefilling the address and making its city field read-only are separate options. Moving the prefill to a stable ID while leaving the display setting attached to “Address on step two” would fix only half the integration. When the block moves, the right value could show up in a field that has unexpectedly become editable.

For that setup I'd list three expectations alongside the example before making the change. The city appears under the correct address, that particular field is read-only and any other address on the form is still editable. Now a rename, a move and a duplicate are three useful tests with different outcomes. A rename should carry both settings with it. A move shouldn't change which address they belong to. A freshly duplicated address should have its own ID. That last check is a good way of discovering whether a convenient copy operation has accidentally created two targets for one piece of external data.

## Try the edit the other person will make

We kept the older form of data injection working for existing embeds. For the new one, a useful acceptance test is to prefill the address, rename the block, move it, and open the _same_ embed again. It's a small sequence, but it tests the promise the agency and the Journey author are both relying on.

Two more cases are worth trying if you maintain something like this. Let the host remove the embedded form and insert it again. Does the first step still have the prefills when it next renders? Then try starting on a later step when routing depends on a value from an earlier one. A correctly shaped payload can still give the wrong experience if the relevant logic never ran.

I like running those checks on both the iframe embed and the web component. The host pages differ, but an agency choosing between them should be able to rely on the same address showing up in the same place. That was the actual promise behind the move to IDs. A passing assertion about the shape of the options only covers the first half of it.

I still like readable integration code. In this case putting the readable names in the builder gives the person doing the setup a better experience, while the ID does its quiet job on the website. The [Journey Embed SDK guide](https://docs.epilot.io/docs/journeys/sdk/) has the full configuration and shows where to generate it.
