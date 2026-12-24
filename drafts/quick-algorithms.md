# How do I solve this model? · Method reference

*Draft for review. Not published. All numbers are made up.*

Find what kind of problem you have, copy the method, and change only the parts listed under **Change**. Every example is short enough to check by hand or with a formula.

## Which method do I need?

| What must be true at the solution? | Example | Method |
| --- | --- | --- |
| Two sides are equal | Demand = supply | [Find where a gap is zero](#find-where-a-gap-is-zero) |
| Something is as large as possible | The best spending plan | [Find the best choice](#find-the-best-choice) |
| Nothing changes any more | A steady state | [Repeat until stable](#repeat-until-stable) |
| Best choices, with a last day | Eating a cake in five days | [Work backwards](#work-backwards) |
| Best choices, without a last day | Saving, year after year | [Repeat the value](#repeat-the-value) |
| The future is uncertain | A job that can be lost | [Add risk](#add-risk) |
| What happens to many people? | Who has how much? | [Follow many people](#follow-many-people) |

## Start

```python
import numpy as np
from scipy.optimize import brentq, minimize_scalar
```

## Arrays: the lines you need most

| I want | Write |
| --- | --- |
| 200 numbers from 0 to 6, both included | `np.linspace(0, 6, 200)` |
| the shape | `x.shape` |
| the largest value | `x.max()` |
| the **position** of the largest value | `x.argmax()` |
| the best in each row | `x.max(axis=1)`, `x.argmax(axis=1)` |
| the position closest to 3 | `np.abs(x - 3).argmin()` |
| a column instead of a row | `x.reshape(-1, 1)` |
| multiply and add up | `x @ y` |
| a list filled with minus infinity | `np.full(5, -np.inf)` |

→ Lesson 3.1

## Find where a gap is zero

```python
def gap(p):
    return 100 * np.exp(-0.1 * p) - (20 + 2 * p)

price = brentq(gap, 0, 30)
print(round(price, 2))
```

**Change:** the gap (one side minus the other), and a low and a high end. The gap must be positive at one end and negative at the other.

**You should see** `9.44`. **Check:** `gap(price)` is almost 0. → Lesson 3.2

## Find the best choice

**One choice, any number**

```python
def total(c):
    return np.log(c) + 0.95 * np.log((60 - c) * 1.03 + 40)

result = minimize_scalar(
    lambda c: -total(c), bounds=(1, 98), method="bounded"
)
print(round(result.x, 2))
```

**Change:** what you want to make large, and the smallest and largest possible choice. Keep the minus sign: the tool looks for the **smallest** value.

**You should see** `50.68`.

**Try every value on a list**

```python
choices = np.linspace(1, 98, 971)
print(round(choices[total(choices).argmax()], 1))
```

**You should see** `50.7`. This is slower, but it cannot get stuck on a small hill between two larger ones. **Check:** draw it. Is there one top, and is it inside the range? → Lesson 3.3

## Repeat until stable

```python
def repeat(rule, start, tolerance=0.000001, max_rounds=1000):
    old = start
    for rounds in range(1, max_rounds + 1):
        new = rule(old)
        if abs(new - old) < tolerance:
            return new, rounds
        old = new
    raise RuntimeError(
        "No stable value after " + str(max_rounds) + " rounds"
    )

steady, rounds = repeat(lambda k: 0.3 * k ** 0.33 + 0.9 * k, 1)
print(round(steady, 2))
```

**Change:** the rule and the start.

**You should see** `5.15`. **Check:** start from another value. It does not settle? See [Why does my calculation never settle?](topic-not-converging.md) → Lesson 3.4

## Work backwards

A cake of size 10, five days, and tomorrow counts 0.9.

```python
sizes = np.linspace(0, 10, 1001)
value = np.full(len(sizes), -np.inf)
# The last day: eat everything.
value[1:] = np.log(sizes[1:])

for days_left in [2, 3, 4, 5]:
    new_value = np.full(len(sizes), -np.inf)
    leave = np.zeros(len(sizes), dtype=int)
    for i in range(1, len(sizes)):
        now = np.log(sizes[i] - sizes[:i])
        total_now = now + 0.9 * value[:i]
        leave[i] = total_now.argmax()
        new_value[i] = total_now.max()
    value = new_value

print(round(10 - sizes[leave[1000]], 2))
```

Text after `#` is a note for people. Python does not read it.

**Change:** the grid, the value on the last day, what you get today, and how much tomorrow counts.

**You should see** `2.44`: what to eat today. **Check:** solve two days by hand. → Lesson 4.1

## Repeat the value

The household earns 0.9 in every period, and savings bring 3 percent.

```python
savings = np.linspace(0, 6, 200)
spending = 1.03 * savings.reshape(-1, 1) + 0.9 - savings
utility = np.full(spending.shape, -np.inf)
utility[spending > 0] = np.log(spending[spending > 0])

value = np.zeros(len(savings))
for rounds in range(1, 2001):
    options = utility + 0.95 * value
    new_value = options.max(axis=1)
    done = np.abs(new_value - value).max() < 0.000001
    value = new_value
    if done:
        break

assert done, "The value did not become stable"
choice = options.argmax(axis=1)
print(rounds, round(value[0], 3))
```

`break` leaves the loop. Rows are what you have now, and columns are what you keep.

**Change:** the grid, the spending line, the utility, and how much tomorrow counts (below 1).

**You should see** `227 -2.107`. **Check:** `choice.max()` must be below the last position of the grid. → Lesson 4.2 and [How many grid points do I need?](topic-grid-points.md)

## Add risk

Rows are today, columns are tomorrow, and each row adds up to 1. Position 0 is without a job, and 1 is with a job.

```python
chances = np.array([[0.5, 0.5], [0.1, 0.9]])
assert np.allclose(chances.sum(axis=1), 1)

future = np.array([1, 2])
print(round(future @ chances[1], 2))
```

**You should see** `1.9`: the average future value for someone who has a job today.

**In the model:** the value now has one column for each situation. Replace `value` by the average over tomorrow:

```text
options = utility_with_job + 0.95 * (value @ chances[1])
```

**Check:** make both incomes equal. The result must be the same as without risk. → Lesson 4.3

**The share of time in each situation, in the long run**

```python
share = np.array([1.0, 0.0])
for t in range(200):
    share = share @ chances
print(share.round(3))
```

**You should see** `[0.167 0.833]`.

## Follow many people

```python
rng = np.random.default_rng(1)
job = np.ones(5000, dtype=int)
for t in range(500):
    luck = rng.random(5000)
    job = (luck < chances[job, 1]).astype(int)
print(round((job == 0).mean(), 3))
```

**Change:** the number of people and periods, and what happens in each period. For savings, add `position = choice[position, job]`.

**You should see** `0.166`, close to the 0.167 from above. That is the check. → Lesson 4.4

## Before you trust the answer

- [ ] A simple case that you can solve by hand gives the same number.
- [ ] The answer fits the equation when you put it back.
- [ ] Nobody is stuck at the edge of the grid.
- [ ] Twice as many points, twice the time and another seed hardly change it.
- [ ] Without risk, the large model gives the result of the small one.

## Common messages

| You see | Do this |
| --- | --- |
| `f(a) and f(b) must have different signs` | Draw the gap and choose other ends |
| `could not be broadcast together` | Print both `.shape`. One of them may need `.reshape(-1, 1)` |
| `divide by zero encountered in log` | An impossible choice is included. Give it `-inf` |
| The best choice is the first or last on the list | Make the range wider, or it is a true limit, such as "no borrowing" |
| The worst choice instead of the best | The minus sign in `minimize_scalar` is missing |

More: [What does this message mean?](common-problems.md)
