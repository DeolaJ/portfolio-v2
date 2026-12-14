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

## One rule, several places to use it

I built the API for storing rules and the interface for managing and attaching them to fields in Journey Builder. We made a rule something you can name, reuse and give a helpful error message. A colleague worked on the condition format and on tracking where a rule is used. That last part became important as soon as we allowed the same rule in more than one place.

Here's a made-up format I'd use to test the experience. The supplier wants `VK` followed by six digits. `VK000123` should pass. `VK123` should fail with an instruction explaining how many digits to enter. Storing the input as a number would lose the leading zeroes. A small example like that can tell me quite a lot about the UI, the rule and the data we're saving.

For the first version we supported regular expressions. Someone comfortable with regex could set up that format once, and other builders could pick it by its familiar name. That gave us a manageable first release. It also meant that the person entering a meter reading never had to interpret a regular expression disguised as an error message.

## Editing a rule is the interesting part

Imagine changing the rule after three forms already use it. As the person making the change, I'd want to see which forms those are before I make a previously accepted value invalid. This is why I cared about references when we duplicated or deleted blocks. A shared rule saves people time precisely because it affects more than one place.

There's also a difference between helping someone correct a value in their browser and guaranteeing that every piece of data sent to another system is valid. An import never sees the form. Keeping the definition in a reusable record gives other consumers something they can evaluate too. The [public Validation Rules API](https://docs.epilot.io/docs/sdk/clients/validation-rules/) shows how rules and their uses are represented.

My favourite question to ask when someone proposes a validation rule is “What would you write underneath the field when I get it wrong?” If the person who knows the format can answer that in a sentence, I've got a much better starting point than a red border.
