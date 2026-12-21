# Hints

## 1

Count the letters. The busiest letter forces the widest frame.

## 2

Between `hot` copies you need `hot - 1` gaps, and each gap has `gap` slots beside the letter itself.

## 3

If several letters share that busiest count, they fill the last frame. The schedule is the max of the task count and `(hot - 1) * (gap + 1) + ties`.
