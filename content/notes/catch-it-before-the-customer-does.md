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

In epilot's Journey Builder, you can delete a question from a form and leave a rule three steps later still looking for its answer. Both steps can look fine in preview. It's the person who happens to take that particular route through the form who discovers the problem.

We already had checks for some of these cases. I worked on bringing them into the builder so the person editing the Journey could fix it there. This changed how I wrote the messages. A rule name means something to me because I've seen the code. Someone at a utility trying to publish a form needs to know which question to open and what they can do when they get there.

## Writing the message helped me design the check

I find it easier to design a check once I've written the message I'd want to receive. Here's an example for the deleted question. “The rule on the next step still uses the heating question you removed. Choose another question or remove the rule.” To show anything that useful, the check needs to identify both the missing question and the rule that's still looking for it. The builder also needs somewhere to take the author when they click.

Some of these failures are hard to spot even when you know what you're looking for. A field is still marked as required, but there's no longer a block on the page that can collect it. A condition reads a campaign value that another author deleted. A meter-number field refers to a validation rule that no longer exists. In each case the form can look quite ordinary until somebody takes the particular route that depends on it.

Our engineering checks already recognised some inconsistent configurations. The useful change was getting that knowledge to the person editing the Journey early enough for them to act. I didn't want to show every internal finding. If an author can't tell what to change and we can't give them somewhere to go, displaying a warning just gives them a new thing to worry about.

People can save a Journey through the editor or through the API. We put the checking logic in a shared package. The builder runs it while you edit, and the API runs it on save. The same missing reference produces the same finding either way. Only the builder has to decide where to take someone when they click it.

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

## Which repairs belong on a button?

If a block still holds a reference to a validation rule that no longer exists, we can explain precisely what removing the dead reference will change. That's a reasonable candidate for a one-click repair. If two possible routes lead to a submit button, I can't tell which route the author intended to keep. Offering to repair that would be a fairly confident way to delete somebody's work!

I ended up separating three decisions that had looked like one in the first design. Can we detect the issue? Do we know enough to fix it? Is it serious enough to interrupt a save? Each needs its own answer. Even for a mechanical repair I want the author to choose it and see what changed.

One subtlety about repairing a missing validation rule is what the repair actually achieves. Removing an obsolete reference makes the configuration consistent. It doesn't magically put back the supplier's old meter-number format. If this field still needs that restriction, the author needs to select a replacement rule. I'd want the preview of the repair to say that in the same terms we use in the field editor. Otherwise a reassuring green panel could leave the author with the wrong idea about what's now being checked.

For the same reason, I'd re-run the shared checks on the result before calling a repair complete. A block can be involved in more than one finding. Fixing one reference shouldn't clear the others just because all their messages happen to be attached to the same field.

## A warning that went too far

We originally treated a route that could reach more than one submit button as a reason to block saving. A customer trying to edit an existing Journey ran into it. Our check had found something worth looking at, but the author still had a working flow and a perfectly good reason to save an unrelated change. We changed the check to a warning.

I think about that case whenever someone proposes tightening validation on existing content. I'd want to open an older Journey, change nothing except the wording on one field and try saving. If the new validator refuses, have we identified something that really makes the Journey unusable? Can the author see the problem and resolve it from this screen? And what will happen to the unrelated work they were trying to do?

One other check brought in more noise than help. Colleagues who worked directly with customers told us about it and we removed it. The code had been detecting exactly what we'd asked it to detect. The trouble was that knowing about it didn't give the person editing the form anything useful to do.

These days I write three lines when proposing a check. What will the customer experience if the author leaves this alone? Which edit can we make safely on their behalf? Can they still save their work? For the two-submit-button case my answers are different on each line. I wish I'd written them out the first time.
