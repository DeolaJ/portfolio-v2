---
title: How we made validation rules reusable in Journey Builder
subtitle: A supplier knows what a valid account number looks like. We let them define it once and reuse it.
slug: let-customers-define-valid
publishedAt: '2026-12-03'
author: Adeola Adeyemo
series: Building Journeys
tags:
  - APIs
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

A contract account number can look perfectly reasonable and still be wrong. Say a supplier expects two letters and six digits. You type five digits, the website thanks you and you put the letter away. The problem only shows up later.

I can build an input that accepts letters and numbers. Only the supplier knows that _their_ account numbers start with two particular letters, and that the leading zero matters.

So with epilot Journeys (the step-by-step online services suppliers build for their customers), we wanted the supplier to define what valid means.

## Define it once

I built the service and API that store these rules for each organisation, and the screens for creating them and attaching them to fields. A colleague worked on the rule format and on tracking where each one is used.

A supplier gives a rule a name and writes its own error message, something like “Enter the six digits after VK, including any zeros at the start.” Then anyone building a Journey can pick it from a list.

The obvious shortcut was to put the pattern straight onto each field. It works until the second Journey. Now there are two copies of what the business thinks is one rule, and updating one leaves the other looking perfectly fine.

## What we shipped, and what we didn't

The first version used regular expressions, a compact code for describing text patterns. Someone comfortable writing one could set it up once for colleagues who only ever needed to select it.

I had also sketched a friendlier editor, where you describe the format the way you would say it: the letters VK, then six digits. We left it out so the first release stayed manageable.

## Shared things need care

A rule used in three places saves time precisely because it affects all three. That cuts both ways. Before anyone tightens it, they should see where it's used, so a number that was accepted yesterday doesn't get rejected by surprise.

I test with three examples. With VK and six digits, `VK000123` should pass, `VK12345` is one digit short and `AB000123` has the wrong letters. They let a colleague understand the rule without reading any code.

There's also a limit worth being honest about. Checking a value while someone types helps that person. It does nothing for data imported from another system, which never sees the screen. Keeping the rule as its own record, with its own [API](https://docs.epilot.io/docs/sdk/clients/validation-rules/), is what makes it possible to check it elsewhere too.

If you're validating a format you didn't invent, write the error message with the person who knows it.
