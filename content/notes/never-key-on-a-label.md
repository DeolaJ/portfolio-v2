---
title: Why we switched to IDs for form prefills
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

One of our customers renamed a block in Journey Builder. The form still opened, the address fields were still there, but the website stopped prefilling them. I can understand why nobody expected that. When I change the label on a form, I don't usually go looking for a matching bit of JavaScript on somebody else's website.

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

It was particularly easy for us to miss because a customer could still complete the form. They just had to enter the address a second time. To catch that, you need to start where the customer started, on the page that already asked for their address. Opening the Journey in isolation skips the part that broke.

## An idea I changed my mind about

I actually argued against using the block IDs at first. I proposed giving each block a readable integration name like `deliveryAddress`. It looked lovely in the example code. Then we worked through the setup for the person building the form. They'd have a label to choose, a second name to keep unique, and a decision to make about both whenever they renamed the field. I was asking quite a lot of them to save a developer from looking at a UUID.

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

## What we missed in the first tests

We added end-to-end tests on pages using both kinds of embed, the iframe and the web component. The first sequence I'd recommend copying is to prefill an address, rename the block, move it and open the very same embed again. Keep the website's snippet unchanged. That's what the agency that installed it will do when someone at the supplier edits the form.

Two bugs we fixed after launch taught me to try a little more than that. When the host page removed a Journey and inserted it again, the first step could lose its initial values. In another case the host opened a later step directly. The data was there, but the logic on an earlier step hadn't run, so an availability check could send someone down the wrong route.

For the first case, check the address again after the form has been put back on the page. For the second, try a postcode outside the service area and check which step actually opens. Both bugs could get past a test that only compared the options passed into the SDK. That took me back to the customer who renamed the field. They didn't care whether our options were well formed. They could see the address was missing.

I still like being able to read an integration at a glance. Now the builder shows the name an author recognises and generates the ID the website needs. If you're setting up a Journey yourself, the [SDK guide](https://docs.epilot.io/docs/journeys/sdk/) shows where to copy the options.
