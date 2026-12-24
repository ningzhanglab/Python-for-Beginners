# Why does my calculation never settle?

*Draft for review. Not published. All numbers are made up.*

**You have** code that repeats a step until the result is stable. It never stops, ends with "No stable value", or stops at a wrong answer.

## Quick answer

**Print the change in each round.** Do not guess. The change tells you what is wrong:

| The change in each round | Means | Go to |
| --- | --- | --- |
| gets smaller, but slowly | It works and needs more rounds | [Slow](#it-gets-smaller-but-slowly) |
| gets larger | The steps are too big | [Too big](#it-gets-larger-or-jumps-up-and-down) |
| stays the same | It jumps between two values, or the rule never settles | [Too big](#it-gets-larger-or-jumps-up-and-down), [Patience](#a-savings-model-never-settles) |
| goes up and down without order | New random numbers in every round | [Random](#it-goes-up-and-down-without-order) |
| is `nan` | An impossible calculation | [nan](#it-is-nan) |

## Look at the change

```python
def watch(rule, start, rounds=5):
    old = start
    last_change = None
    for number in range(1, rounds + 1):
        new = rule(old)
        change = abs(new - old)
        if last_change:
            ratio = round(change / last_change, 2)
            print(number, round(new, 3),
                  "change", round(change, 3), "ratio", ratio)
        else:
            print(number, round(new, 3),
                  "change", round(change, 3))
        last_change = change
        old = new
```

**Change:** nothing in the function. Call it with your own rule and your own start.

The **ratio** compares this change with the one before. Below 1, the changes shrink. Above 1, they grow.

If your result is a whole list of values, use `np.abs(new - old).max()`: the largest change in the list.

## It gets smaller, but slowly

The Solow model from [Lesson 3.4](lesson-3.4-iterate.md):

```python
def next_capital(k):
    return 0.3 * k ** 0.33 + 0.9 * k

watch(next_capital, 1)
```

**You should see** ratios from 0.99 down to 0.97. All are below 1, so it will settle, but it takes time.

**Do this:** allow more rounds. Do **not** make the tolerance larger just to finish.

**How far is it still?** When the ratio is steady, this is a good estimate:

distance left ≈ change × ratio / (1 − ratio)

With a ratio of 0.93, the distance is about 13 times the last change. So a change of 0.01 means that you are still about 0.13 away.

## It gets larger, or jumps up and down

```python
def wild_market(price):
    return (100 - 20 - 2.5 * price) / 2

watch(wild_market, 10)
```

**You should see** a ratio of 1.25 each time: the jumps grow. A ratio of exactly 1 means that it jumps between the same two values forever.

**Do this:** move only part of the way.

```python
def smaller_step(
    rule, start, step, tolerance=0.000001, max_rounds=1000
):
    old = start
    for rounds in range(1, max_rounds + 1):
        new = (1 - step) * old + step * rule(old)
        if abs(new - old) < tolerance:
            return round(float(new), 2), rounds
        old = new
    return "no stable value", max_rounds

for step in [0.1, 0.25, 0.5, 0.75, 0.9]:
    print(step, smaller_step(wild_market, 10, step))
```

**You should see:**

| Step | Answer | Rounds |
| --- | --- | --- |
| 0.1 | 17.78 | 58 |
| 0.25 | 17.78 | 20 |
| 0.5 | 17.78 | 9 |
| 0.75 | 17.78 | 45 |
| 0.9 | no stable value | 1000 |

Start with 0.5. If it still jumps, take 0.25. Very small steps are safe but slow. They also make each change small, so use a smaller tolerance with them.

**Or use another method.** If you look for one number, write the problem as a gap of zero and use `brentq` from [Lesson 3.2](lesson-3.2-equilibrium.md). It does not depend on the size of the steps.

## It goes up and down without order

Your rule draws **new** random numbers in every round. Then the result changes each time, even when you have arrived.

```python
import numpy as np

rng = np.random.default_rng(1)

def new_luck(x):
    return 0.5 * x + rng.normal(1, 1, 1000).mean()

shocks = np.random.default_rng(1).normal(1, 1, 1000)

def same_luck(x):
    return 0.5 * x + shocks.mean()

print(smaller_step(new_luck, 1, step=1))
print(smaller_step(same_luck, 1, step=1))
```

**You should see** `('no stable value', 1000)`, then `(1.89, 20)`.

**Do this:** draw the random numbers **once**, before the loop, and use the same ones in every round.

## It is nan

`nan` means "not a number". A comparison with `nan` is never true, so the code never stops by itself.

```python
print(abs(np.nan - 1) < 0.000001)
```

**You should see** `False`.

Common causes: the logarithm of a negative number, zero divided by zero, or `-inf` minus `-inf`. The last one happens when **no** choice is possible for some amount of savings.

**Do this:** stop at once when it appears, by adding this line inside the loop:

```text
assert not np.isnan(new).any(), "nan in round " + str(rounds)
```

Then print the values that went into that round.

## A savings model never settles

In models such as [Lesson 4.2](lesson-4.2-saving.md), the changes shrink by the **patience** in each round. More patience means more rounds:

| Patience | Rounds until stable |
| --- | --- |
| 0.95 | 227 |
| 0.96 | 285 |
| 0.99 | 1,039 |
| 1 | never |

- With a patience of 1 or more, the total grows without end. It must be below 1.
- A model with short periods, such as months, has a patience close to 1. It needs many more rounds. That is normal.
- If the ratio is **not** close to the patience, look for a mistake. For example, `value = new_value` may be missing, or in the wrong place.

## It stops, but the answer is wrong

1. **Put the answer back** into the equation. Is the gap zero? Does the rule give the same value again?
2. **Make the tolerance ten times smaller.** Does the answer move? Then you stopped too early.
3. **Start somewhere else.** Another answer may mean that there is more than one solution.
4. **Think about the unit.** A tolerance of 0.01 is small for a price of 1,000, and large for an interest rate of 0.03.

## Remember

- Always have a limit on the number of rounds.
- Print the change before you change the code.
- Never accept a result only because the code stopped.

**More:** [Lesson 3.4](lesson-3.4-iterate.md) · [How many grid points do I need?](topic-grid-points.md) · [How do I solve this model?](quick-algorithms.md)
