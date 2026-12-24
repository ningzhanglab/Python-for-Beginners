# How many grid points do I need?

*Draft for review. Not published. All numbers are made up.*

**You have** a model in which people choose from a list of amounts, a **grid**. You do not know how long the list should be.

## Quick answer

There is no number that is right for every model. **Double the points until the result you report no longer moves.**

1. Get the code right with few points, such as 50.
2. Check the **top** of the grid. This often matters more than the number of points.
3. Double the points: 100, 200, 400.
4. Stop when the change is too small to matter for your question.

## Three separate questions

| Question | If you get it wrong |
| --- | --- |
| How high does the grid go? | People stop at the top, and the answer is false |
| How many points? | The answer jumps around |
| Where are the points? | You waste time on amounts that nobody has |

The numbers below come from the model in [Lesson 4.4](lesson-4.4-wealth.md). To repeat them, run its first two code cells, so that `solve_household` and `simulate` exist.

## 1. Check the top first

```text
savings, choice = solve_household(100, top=0.5)
wealth, _, _ = simulate(savings, choice)
print(round(wealth.mean(), 3), wealth.max(), savings.max())
```

| Top of the grid (100 points) | Average savings | Largest savings | |
| --- | --- | --- | --- |
| 0.5 | 0.370 | 0.50 | **Wrong:** people are stuck at the top |
| 0.8 | 0.519 | 0.80 | **Wrong:** still stuck |
| 1.0 | 0.536 | 0.89 | Fine |
| 1.5 | 0.537 | 0.89 | Fine |

The right answer is about 0.537. **More points do not repair a top that is too low.**

**The test:** compare `wealth.max()` with `savings.max()`. If they are equal, raise the top.

## 2. Then double the points

| Points (top = 6) | Average savings | Without savings |
| --- | --- | --- |
| 50 | 0.549 | 0.064 |
| 100 | 0.505 | 0.059 |
| 200 | 0.535 | 0.058 |
| 400 | 0.538 | 0.053 |
| 800 | 0.536 | 0.053 |
| 1600 | 0.536 | 0.051 |

Two things to notice:

- **50 points look better than 100 by luck.** One good number proves nothing. Look for several in a row that agree.
- **It depends on the question.** For the average, 200 points are enough if you report "about 0.54". The share without savings still moves from 0.058 to 0.053 after that.

## 3. Then put the points where they matter

In this model nobody has more than about 0.9, but the grid goes up to 6. So most points are never used.

| Grid | Average savings |
| --- | --- |
| 100 points up to 6 | 0.505 |
| 400 points up to 6 | 0.538 |
| **100 points up to 1.5** | **0.537** |

A shorter grid gives the same answer with a quarter of the points. But first use a high top to see how much people save. Then lower it, with some room to spare.

**More points near zero.** In many models the difficult choices are made by people with little. You can put more points there:

```python
import numpy as np

even = np.linspace(0, 6, 7)
closer = 6 * np.linspace(0, 1, 7) ** 2
print(even)
print(closer.round(2))
```

**You should see** `[0. 1. 2. 3. 4. 5. 6.]`, then `[0.   0.17 0.67 1.5  2.67 4.17 6.  ]`. Both have seven points from 0 to 6, but the second has four of them at 1.5 or below.

This helps when some people have very much and many have little. Here, with 100 points up to 6, it moves the average from 0.505 to 0.524: closer, but not as good as a sensible top.

## What does it cost?

Every amount is compared with every other amount. **Twice as many points mean four times as many combinations.**

| Points | Combinations for each income |
| --- | --- |
| 100 | 10,000 |
| 400 | 160,000 |
| 1,600 | 2,560,000 |

So build and test the code with 50 points. Use many points only for the final run.

## Is it the grid or the luck?

If your model uses random numbers, keep the **same seed** while you change the grid. Otherwise you see two changes at once.

Then change only the seed. In Lesson 4.4, three seeds give 0.538, 0.541 and 0.544. A grid that moves the answer by less than that is good enough: more points would not make the result more certain, but more households would.

## What to write in the paper

> We use 400 grid points for savings between 0 and 6. No household reaches the upper limit. With 800 points, average savings change from 0.538 to 0.536.

**More:** [Why does my calculation never settle?](topic-not-converging.md) · [How do I solve this model?](quick-algorithms.md)
