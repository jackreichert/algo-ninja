# Lesson: Products aside

This lesson gives away the answer. It names the move that solves the kata.

The walkthrough has the code.

## What it is

The product aside from one element is the product of every element in the list except that one occurrence. Another copy of the same number, stored at a different index, still multiplies in. The element at the chosen index is left out once.

The product of no factors is 1. A list of one element therefore yields a list holding 1. An empty list yields an empty list. Zeros are factors like any other integer. Division is not used.

In `[1, 2, 3, 4]` the result is `[24, 12, 8, 6]`. In `[0, 1, 2]` the first product is `1 × 2`, and the other two include the zero, so the result is `[2, 0, 0]`. In `[0, 0, 2]` every product includes a zero. The input stays unchanged.

## Why it matters

One fresh loop per index repeats the same multiplications. The length may be a hundred thousand. The output may occupy memory linear in the length. Extra working memory, besides that output, has to stay fixed, and the whole computation has to be linear.

The factors to the left of an index and the factors to the right split the product. A left-to-right pass can write, at each index, the product of the strict prefix before it. The slot at the first index starts at 1. A right-to-left pass multiplies into each slot the product of the strict suffix after it. Each pass keeps one running product. That integer is the working memory. A zero forces the running product to zero from there on. One zero still leaves a nonzero product at its own index. Two zeros put a zero in every slot.

## How it is used

A model that scores a joint weight sometimes needs the weight with one factor removed. The factors are the list. The aside-product is that weight. A zero factor remains in every product that includes its index.

A device without a divide instruction can report, for each sensor, the product of the other sensors. The two running products are the method. Dividing a grand product by the current sensor is undefined when that sensor reads zero.

## On this kata

After the left-to-right pass, slot `i` holds the product of the elements strictly before `i`. After the right-to-left pass, that slot holds the prefix product times the product of the elements strictly after `i`.

The left-to-right step writes the running product into the slot, then multiplies the current element into the running product. The right-to-left step multiplies the right-hand running product into the slot, then multiplies the current element into that right-hand product.

On `[1, 2, 3, 4]` the slots become `[24, 12, 8, 6]`. On `[0, 1, 2]` they become `[2, 0, 0]`. On `[0, 0, 2]` they become `[0, 0, 0]`. On `[7]` the only slot stays 1. On `[]` the result is empty.

Each pass touches every index once, so the time is linear. Besides the output, the working memory is one running product at a time.

## Check

In `[0, 1, 2]`, why is the first result 2 while each of the other two results is 0?

[The drill](../../../lessons/the-drill.md)
