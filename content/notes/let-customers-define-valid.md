---
title: Who decides what a valid meter number looks like?
subtitle: Building reusable validation rules for people who know their data better than I do.
slug: let-customers-define-valid
publishedAt: '2026-12-03'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - Data Quality
  - No-Code
  - Product Engineering
  - Energy Tech
imageLink: /notes/covers/let-customers-define-valid.webp
imageAlt: A steel gauge measures a row of brass pins of different sizes.
imageWidth: 1200
imageHeight: 675
backdropColor: rgba(30, 28, 32, 0.18)
---

A placeholder that says `VK123456` looks helpful right up until you start typing. Then it disappears. If you leave out a digit and the form still says thank you, you have every reason to believe you've finished. Someone at the supplier may only discover the problem when they try to use that account number in another system.

Working on validation rules at epilot made me appreciate how much knowledge sits with the people configuring a form. I can build an input that accepts letters and numbers. The person at the utility knows that _their_ contract account number starts with two particular letters, that the leading zero matters, and that the meter number on the same letter is something else entirely.

The consequence can be a long way from the input. A customer submits the form and gets a confirmation. Their details might then be copied into a document, used to start a workflow or passed to the system that manages their contract. If the account number is wrong, it might be the colleague processing the request who spots it. By then the person who had the letter in front of them has closed the page.

Adding another example to the placeholder helps someone who happens to notice and remember it. Giving the supplier a way to describe the rule lets the form recognise the mistake while the answer is still within reach. I also wanted the supplier to decide how to explain it. “Six digits after VK, including any leading zeroes” is more helpful here than a generic message about invalid characters.

## One rule, several places to use it

I built the API for storing rules and the interface for managing and attaching them to fields in Journey Builder. We made a rule something you can name, reuse and give a helpful error message. A colleague worked on the condition format and on tracking where a rule is used. That last part became important as soon as we allowed the same rule in more than one place.

Here's a made-up format I'd use to test the experience. The supplier wants `VK` followed by six digits. `VK000123` should pass. `VK123` should fail with an instruction explaining how many digits to enter. Storing the input as a number would lose the leading zeroes. A small example like that can tell me quite a lot about the UI, the rule and the data we're saving.

For the first version we supported regular expressions. Someone comfortable with regex could set up that format once, and other builders could pick it by its familiar name. That gave us a manageable first release. It also meant that the person entering a meter reading never had to interpret a regular expression disguised as an error message.

## What I left out of the first version

Putting a regular expression directly on every field looked like a quick way to get started. The complication comes the second time a supplier uses the format. If they're copying the expression, the example and the error message into another form, they now have two independent versions of what the business thinks is one rule. Updating one leaves the other looking perfectly valid in the editor.

In the proposal I explored a friendlier way to author the same example. Describe a fixed piece of text and then a number of digits. Here's how I sketched that idea as data.

```typescript
const accountNumberPattern = {
  type: 'pattern',
  patterns: [
    { type: 'static', value: 'VK' },
    { type: 'digits', count: 6 },
  ],
};
```

That would give an editor something more useful to show than punctuation. Pick “fixed text”, enter VK, then add six digits. You could generate an example from the pieces or explain which piece a value didn't match. We scoped that authoring experience out of the first release. Naming and sharing the rule was the decision other features would depend on, and a regex was enough to put that part in front of people.

I built a small service to store the rules per organisation and a separate interface for creating and editing them. In Journey Builder that meant a picker on the field and a way to open the rule editor without losing your place. Keeping the manager separate mattered to me because the supplier's definition of a valid account number should still make sense if the next team wants to collect it somewhere else.

What I would ask someone configuring it to try first is a small set of examples, kept next to the business explanation. One value the supplier accepts, one that's nearly right, and one with the right digits but the wrong prefix. For our made-up account number those might be `VK000123`, `VK12345` and `AB000123`. I also want to know whether spaces people copy from a letter are meaningful. That's a question for the supplier before it's a decision for the person writing the expression.

The more places that pick up a rule, the more valuable those examples become. They let someone explain a change to a colleague without asking them to read the expression, and give QA exactly the values that should behave differently after the change.

## Editing a rule is the interesting part

Imagine changing the rule after three forms already use it. As the person making the change, I'd want to see which forms those are before I make a previously accepted value invalid. This is why I cared about references when we duplicated or deleted blocks. A shared rule saves people time precisely because it affects more than one place.

A useful acceptance test starts with one Journey and two fields using the same rule. Duplicate one of the blocks. Should editing the duplicate create a new copy of the rule? In this design the block holds a reference, so I'd expect it to use the shared rule until someone deliberately picks a different one. Now delete the original block. The duplicate still needs its rule, and the list of places using that rule should reflect what remains.

I'd test the wording in both places too. “Look at the top of your welcome letter” might be excellent guidance for someone entering a contract account number. Reusing it on a meter-reading field would be quite confusing, even if by coincidence the two values use the same number of digits. A title and a good example in the picker help the author recognise the business rule they actually meant to select.

There's also a difference between helping someone correct a value in their browser and guaranteeing that every piece of data sent to another system is valid. An import never sees the form. Keeping the definition in a reusable record gives other consumers something they can evaluate too. The [public Validation Rules API](https://docs.epilot.io/docs/sdk/clients/validation-rules/) shows how rules and their uses are represented.

That's also where I draw the line around the first release. Immediate feedback in the browser was a real improvement for a person completing a Journey. Evaluating a rule when other systems write or import data is a separate job. It needs a caller, a decision about what to do with a rejected record and an explanation for whoever has to correct it. Giving those callers a common definition makes that possible without pretending the form has already done it for them.

My favourite question to ask when someone proposes a validation rule is “What would you write underneath the field when I get it wrong?” If the person who knows the format can answer that in a sentence, I've got a much better starting point than a red border.
