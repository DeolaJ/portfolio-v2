---
title: What should a no-code builder let you fix in one click?
subtitle: How I designed configuration checks for the person editing a Journey.
slug: catch-it-before-the-customer-does
publishedAt: '2026-11-21'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - No-Code
  - Product Engineering
  - Data Quality
  - Customer Empathy
imageLink: /notes/covers/catch-it-before-the-customer-does.webp
imageAlt: A mechanic uses a gauge to check the rim of a bicycle wheel.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

Suppose you remove a question from a form. Somewhere three steps later, a rule still uses the answer to that question. It's easy to do when you're making a quick edit, especially if somebody else built the original form. You can read the whole thing in preview and never realise that one route through it no longer works.

I worked on a panel in epilot's Journey Builder for exactly this kind of problem. The people using it might work in sales or operations at an energy supplier. Giving them the name of the rule that failed would make life easier for _me_. They need to know what their customer will see and where to go to fix it.

## Writing the message helped me design the check

I like to write an example message before I implement a validator. For the case above, I might write: “The heating question was removed. The rule on the next step still uses its answer. Choose a different question or remove the rule.” That's illustrative wording, but writing it makes three requirements obvious. We need to know what went missing, locate the thing that uses it and give the author a way back to that exact place.

Some of these failures are hard to spot even when you know what you're looking for. A field is still marked as required, but there's no longer a block on the page that can collect it. A condition reads a campaign value that another author deleted. A meter-number field refers to a validation rule that no longer exists. In each case the form can look quite ordinary until somebody takes the particular route that depends on it.

Our engineering checks already recognised some inconsistent configurations. The useful change was getting that knowledge to the person editing the Journey early enough for them to act. I didn't want to show every internal finding. If an author can't tell what to change and we can't give them somewhere to go, displaying a warning just gives them a new thing to worry about.

We also had more than one way to change a Journey. A check written only for the builder would give a different answer for configuration changed through the API. We shared the checking logic so we could give both callers the same finding. The UI could then do the part it was good at, like taking the author to the right step.

## One check that both callers can use

I wanted a check to take the configuration and the information it depends on, and return a finding without changing either. In simplified form, here's the kind of result a check for a missing rule can produce.

```typescript
// Simplified: one check, shared by Journey Builder and the Journey API
export const missingValidationRule: Check = (journey, context) =>
  journey.blocks
    .filter((block) => block.validationRuleId && !context.rules.has(block.validationRuleId))
    .map((block) => ({
      severity: 'warning',
      target: { blockId: block.id },
      autoFix: 'remove-validation-rule-reference',
    }));
```

The block ID is important. It lets the builder take the author straight to the relevant field even if the label has changed. The repair name tells the interface which action it can offer. The API can use the same finding when configuration arrives from an integration. It doesn't need to know anything about the panel, and the panel doesn't have to recreate the rule from an error message.

There's a small testing benefit too. I can give the check a Journey with two blocks, one pointing to an existing rule and one pointing to a missing rule. I expect a single finding against the second block. Then I can test what the author sees separately. A wording change in the panel shouldn't require rewriting the check, and a new way to save configuration should get the same answer.

## When I'd offer a fix

If a block still holds a reference to a validation rule that no longer exists, we can explain precisely what removing the dead reference will change. That's a reasonable candidate for a one-click repair. If two possible routes lead to a submit button, I can't tell which route the author intended to keep. Offering to repair that would be a fairly confident way to delete somebody's work!

I ended up separating three decisions that had looked like one in the first design. Can we detect the issue? Do we know enough to fix it? Is it serious enough to interrupt a save? Each needs its own answer. Even for a mechanical repair I want the author to choose it and see what changed.

One subtlety about repairing a missing validation rule is what the repair actually achieves. Removing an obsolete reference makes the configuration consistent. It doesn't magically put back the supplier's old meter-number format. If this field still needs that restriction, the author needs to select a replacement rule. I'd want the preview of the repair to say that in the same terms we use in the field editor. Otherwise a reassuring green panel could leave the author with the wrong idea about what's now being checked.

For the same reason, I'd re-run the shared checks on the result before calling a repair complete. A block can be involved in more than one finding. Fixing one reference shouldn't clear the others just because all their messages happen to be attached to the same field.

## A warning that went too far

We originally treated a route that could reach more than one submit button as a reason to block saving. A customer trying to edit an existing Journey ran into it. Our check had found something worth looking at, but the author still had a working flow and a perfectly good reason to save an unrelated change. We changed the check to a warning.

I think about that case whenever someone proposes tightening validation on existing content. I'd want to open an older Journey, change nothing except the wording on one field and try saving. If the new validator refuses, have we identified something that really makes the Journey unusable? Can the author see the problem and resolve it from this screen? And what will happen to the unrelated work they were trying to do?

The next thing I'd watch is what people do with the panel after the first week. Colleagues who work with customers helped us identify a noisy check, and we removed it. It was detecting what it had been written to detect. That didn't make it worth showing every time. I'd much rather someone pay attention to three specific findings than learn to close a panel containing twelve.

If you have a panel like this in your product, try opening it with someone who didn't write the checks. Give them a form to repair and sit on your hands for a minute. The moment you feel the urge to explain a warning is usually the moment you've found your next edit.
