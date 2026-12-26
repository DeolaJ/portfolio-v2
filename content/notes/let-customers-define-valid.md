---
title: How we made validation rules reusable in Journey Builder
subtitle: A supplier knows the format of its account numbers. My job was to let someone define it once and share it across forms.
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

A contract account number can look perfectly reasonable and still be wrong. Say a supplier asks for two letters followed by six digits. You enter five digits, the form thanks you and you put the letter away. It's only later, when someone at the supplier tries to use that number, that the missing digit becomes a problem.

Working on validation rules at epilot made me appreciate how much knowledge sits with the people configuring a form. I can build an input that accepts letters and numbers. The person at the utility knows that _their_ contract account number starts with two particular letters, that the leading zero matters, and that the meter number on the same letter is something else entirely.

Think about what happens after submission. That value might go into a document or into the system that manages the customer's contract. Both can accept the same string and use it differently. Once you see where the number is going, the question to ask the supplier becomes much more specific. Which formats can the receiving system recognise, and how does someone find the right value on their letter?

We could show an example in the placeholder, but that disappeared as soon as someone typed. I wanted the utility to be able to explain its own rule while the person still had the letter in front of them. Even a short message like “Enter the six digits after VK, including any zeroes at the beginning” gives them something to check.

## One rule, several places to use it

I built the API for storing rules and the interface for managing and attaching them to fields in Journey Builder. We made a rule something you can name, reuse and give a helpful error message. A colleague worked on the condition format and on tracking where a rule is used. That last part became important as soon as we allowed the same rule in more than one place.

Here's a made-up format I'd use to test the experience. The supplier wants `VK` followed by six digits. `VK000123` should pass. `VK123` should fail with an instruction explaining how many digits to enter. Storing the input as a number would lose the leading zeroes. A small example like that can tell me quite a lot about the UI, the rule and the data we're saving.

For the first version we supported regular expressions. Someone comfortable with regex could set up that format once, and other builders could pick it by its familiar name. That gave us a manageable first release. It also meant that the person entering an account number could get an explanation in the supplier's own words.

## What shipped first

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

I liked this version because the author could describe the format in the same order they'd say it out loud. We could even generate an example from the pieces. We left that editor out of the first release. We shipped a rules tab, a picker and support for regular expressions. Anyone comfortable writing the expression could set it up once for colleagues who'd only ever need to select it.

I built a small service to store the rules per organisation and a separate interface for creating and editing them. In Journey Builder that meant a picker on the field and a way to open the rule editor without losing your place. Keeping the manager separate mattered to me because the supplier's definition of a valid account number should still make sense if the next team wants to collect it somewhere else.

I use three sample values to explain a rule like this.

- `VK000123` should pass. The zeroes at the beginning count.
- `VK12345` has the right prefix and one digit too few.
- `AB000123` has six digits but the wrong prefix.

One question the examples don't answer is whether spaces copied from a letter should count. That's something I'd check with the supplier before deciding what to put in the expression.

The more places that pick up a rule, the more valuable those examples become. They let someone explain a change to a colleague without asking them to read the expression, and give QA exactly the values that should behave differently after the change.

## What happens when a shared rule changes?

Imagine changing the rule after three forms already use it. As the person making the change, I'd want to see which forms those are before I make a previously accepted value invalid. This is why I cared about references when we duplicated or deleted blocks. A shared rule saves people time precisely because it affects more than one place.

A useful acceptance test starts with one Journey and two fields using the same rule. Duplicate one of the blocks. Should editing the duplicate create a new copy of the rule? In this design the block holds a reference, so I'd expect it to use the shared rule until someone deliberately picks a different one. Now delete the original block. The duplicate still needs its rule, and the list of places using that rule should reflect what remains.

I'd test the wording in both places too. “Look at the top of your welcome letter” might be excellent guidance for someone entering a contract account number. Reusing it on a meter-reading field would be quite confusing, even if by coincidence the two values use the same number of digits. A title and a good example in the picker help the author recognise the business rule they actually meant to select.

There's also a difference between helping someone correct a value in their browser and guaranteeing that every piece of data sent to another system is valid. An import never sees the form. Keeping the definition in a reusable record gives other consumers something they can evaluate too. The [public Validation Rules API](https://docs.epilot.io/docs/sdk/clients/validation-rules/) shows how rules and their uses are represented.

That's also where I draw the line around the first release. Immediate feedback in the browser was a real improvement for a person completing a Journey. Evaluating a rule when other systems write or import data is a separate job. It needs a caller, a decision about what to do with a rejected record and an explanation for whoever has to correct it. Giving those callers a common definition makes that possible without pretending the form has already done it for them.

If you're building validation for a format you didn't invent, ask the person who knows it to write the error message with you. I can write a regular expression for VK and six digits. Someone at the supplier can tell the customer which number on their letter to look for. The form is better when we do both.
