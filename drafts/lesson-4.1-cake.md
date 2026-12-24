# 4.1 How much of the cake should I eat today?

*Draft for review. Not published. All numbers are made up.*

**Before this page:** Lessons 3.3 and 3.4. Read the four lessons of Part 4 in order, because each one builds on the last.

**Do you need Part 4?** Only if you want to understand or build models of choices over time. It is the hardest part of this tutorial.

## You will learn

- Solve a problem with many days by starting from the last day.
- Say what "the value of having something left" means.
- Check the result against a formula.

## Why it matters

Saving, studying and investing all have the same shape: what you use today is gone tomorrow. The smallest example is a cake.

## The problem

You have a cake and a number of days. What you eat gives <span data-econ-kit><span class="gloss"><button type="button" aria-describedby="g-ut">utility</button><span class="tip" role="tooltip" id="g-ut">How good something is for you, written as a number. The first bites count most.</span></span></span> `log(amount)`, as in Lesson 3.3. Tomorrow counts 90 percent as much as today. The cake does not grow and does not spoil.

## By hand: four slices, two days

On the last day the choice is easy: eat everything that is left. So on the first day you only choose how much to **leave**.

```python
import numpy as np

for leave in [1, 2, 3]:
    eat = 4 - leave
    print(
        eat,
        leave,
        round(np.log(eat) + 0.9 * np.log(leave), 3),
    )
```

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. Which plan is best?</legend>
<div><label><input type="radio" name="cake"> Eat 3 today and leave 1</label><p><b>Not quite.</b> The third slice today adds less than a second slice would add tomorrow.</p></div>
<div><label><input type="radio" name="cake"> Eat 2 today and leave 2</label><p class="ok"><b>Yes.</b> Tomorrow counts almost as much as today, so an even split is best.</p></div>
<div><label><input type="radio" name="cake"> Eat 1 today and leave 3</label><p><b>Not quite.</b> Tomorrow counts a little less than today. There is no reason to wait that much.</p></div></fieldset>
</div>

**You should see:**

| Eat today | Leave | Total |
| --- | --- | --- |
| 3 | 1 | 1.099 |
| 2 | 2 | 1.317 |
| 1 | 3 | 0.989 |

Eat 2 and leave 2.

## Three days: use what you already know

With three days you could write down every plan. There is a shorter way. **After today, you face a problem with two days, and you have just solved that kind of problem.**

So first note the best total for two days, for each number of slices:

| Slices, with two days left | Best plan | Best total |
| --- | --- | --- |
| 2 | 1, 1 | 0 |
| 3 | 2, 1 | 0.693 |

Now choose today, with four slices and three days:

| Eat today | Leave | Today + 0.9 × best total of the rest |
| --- | --- | --- |
| 1 | 3 | 0 + 0.9 × 0.693 = 0.624 |
| 2 | 2 | 0.693 + 0.9 × 0 = 0.693 |

Eat 2, then 1, then 1. You never had to compare whole plans.

This is the central idea of Part 4:

> value today = the best of ( utility now + 0.9 × value of what is left )

**Value** means: the best total you can still get, if you choose well from here on. In textbooks this line is called the **Bellman equation**.

## Now a real cake

The cake has size 10 and you can cut it as finely as 0.01.

```python
sizes = np.linspace(0, 10, 1001)
print(sizes[:4], len(sizes))
```

**You should see** `[0.   0.01 0.02 0.03] 1001`. This list of possible sizes is called a **grid**. The position in the list tells you the size: position 250 is size 2.5.

**The last day.** Eat everything. So the value of each size is just its logarithm:

```python
value_last_day = np.full(len(sizes), -np.inf)
value_last_day[1:] = np.log(sizes[1:])
print(value_last_day[[0, 100, 1000]].round(2))
```

**You should see** `[-inf  0.    2.3 ]`. Having nothing to eat is infinitely bad here, which is why size 0 gets `-inf`. `np.full` makes a list filled with one number, and `[1:]` means "from position 1 to the end".

**One day earlier.** For every size, try every smaller amount you could leave, and keep the best:

```python
def one_day_earlier(value_tomorrow, patience=0.9):
    value = np.full(len(sizes), -np.inf)
    leave = np.zeros(len(sizes), dtype=int)
    for i in range(1, len(sizes)):
        eat = sizes[i] - sizes[:i]
        total = np.log(eat) + patience * value_tomorrow[:i]
        best = total.argmax()
        value[i] = total[best]
        leave[i] = best
    return value, leave
```

| Line | In words |
| --- | --- |
| `for i in range(1, len(sizes))` | For every size of cake |
| `sizes[:i]` | Everything smaller: the amounts you could leave |
| `total = ...` | Utility now, plus the value of what is left |
| `best = total.argmax()` | The position of the best choice |

`np.zeros(..., dtype=int)` makes a list of zeros for whole numbers, because positions are whole numbers.

The function gives back two lists: the **value** of each size, and the **choice** for each size.

## Work backwards

```python
value = value_last_day
plans = []
for days_left in [2, 3, 4, 5]:
    value, leave = one_day_earlier(value)
    plans.append(leave)
    print(days_left, round(10 - sizes[leave[1000]], 2))
```

Position 1000 is the full cake.

**You should see** what to eat **today** from a full cake:

| Days left | Eat today |
| --- | --- |
| 2 | 5.26 |
| 3 | 3.69 |
| 4 | 2.91 |
| 5 | 2.44 |

More days to come means a smaller piece today.

## Walk forwards

We now know what to do in every situation. Follow the plan for five days:

```python
position = 1000
eaten = []
for leave in reversed(plans):
    next_position = leave[position]
    eaten.append(sizes[position] - sizes[next_position])
    position = next_position
eaten.append(sizes[position])
print(np.round(eaten, 2), round(sum(eaten), 2))
```

`reversed(plans)` starts with the plan for five days left. On the last day you eat the rest.

**You should see** `[2.44 2.2  1.98 1.78 1.6 ] 10.0`.

<div data-econ-kit>
<div class="cells" role="list" aria-label="What you eat on each of five days"><span role="listitem"><small>Day 1</small>2.44</span><span role="listitem"><small>Day 2</small>2.20</span><span role="listitem"><small>Day 3</small>1.98</span><span role="listitem"><small>Day 4</small>1.78</span><span role="listitem"><small>Day 5</small>1.60</span></div>
</div>

Each piece is about 90 percent of the one before, because tomorrow counts 90 percent.

**First backwards, to learn the best choices. Then forwards, to see what happens.** Every model in this part works like that.

## What if you are less patient?

"Tomorrow counts 90 percent" was our choice. Change it and see what happens to the first and the last piece:

<div data-econ-kit>
<div class="play" data-slide>
<div class="hd"><p class="kind">Move one number</p><b>How much is left for day 5?</b></div>
<div class="bd"><div class="needjs"><div class="read"><span>Tomorrow counts</span><b></b><span class="r">Difference</span><b></b></div><input type="range" min="0" max="25" value="20" aria-label="Tomorrow counts"><div class="chart"></div><div class="tell"><span class="ghost" aria-hidden="true"></span><span></span></div><p class="goal" aria-live="polite"><b>Your goal:</b> find out when the first and the last piece are equal.</p></div><p class="nojs">The more tomorrow counts, the smaller the first piece and the larger the last one. At 100 percent all pieces are 2.00.</p><script type="application/json">{"x": [50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100], "top": 6, "xt": [50, 60, 70, 80, 90, 100], "yt": [0, 2, 4, 6], "xlabel": "How much tomorrow counts (%)", "ylabel": "Pieces of a cake of size 10", "alt": "The more tomorrow counts, the smaller the first piece and the larger the last one. At 100 percent all pieces are 2.00.", "goal": {"at": 25, "near": 0, "text": "find out when the first and the last piece are equal.", "done": "When tomorrow counts as much as today, you eat 2 every day."}, "lines": [{"name": "Day 1", "y": [5.1613, 4.9897, 4.8214, 4.6564, 4.495, 4.3373, 4.1832, 4.033, 3.8868, 3.7444, 3.6061, 3.4718, 3.3415, 3.2152, 3.093, 2.9748, 2.8605, 2.7501, 2.6436, 2.5409, 2.4419, 2.3466, 2.2548, 2.1665, 2.0816, 2.0], "color": "#15202b", "dot": true, "at": [56, 5.1]}, {"name": "Day 5", "y": [0.3226, 0.3648, 0.41, 0.4579, 0.5087, 0.5621, 0.6181, 0.6766, 0.7375, 0.8006, 0.8658, 0.933, 1.002, 1.0727, 1.1449, 1.2185, 1.2933, 1.3692, 1.4461, 1.5238, 1.6022, 1.6811, 1.7605, 1.8401, 1.92, 2.0], "color": "#17558f", "dot": true, "at": [56, 1.0]}], "a": ["50%", "52%", "54%", "56%", "58%", "60%", "62%", "64%", "66%", "68%", "70%", "72%", "74%", "76%", "78%", "80%", "82%", "84%", "86%", "88%", "90%", "92%", "94%", "96%", "98%", "100%"], "b": ["4.84", "4.62", "4.41", "4.20", "3.99", "3.78", "3.57", "3.36", "3.15", "2.94", "2.74", "2.54", "2.34", "2.14", "1.95", "1.76", "1.57", "1.38", "1.20", "1.02", "0.84", "0.67", "0.49", "0.33", "0.16", "0.00"], "say": ["You eat 5.16 on day 1 and 0.32 on day 5.", "You eat 4.99 on day 1 and 0.36 on day 5.", "You eat 4.82 on day 1 and 0.41 on day 5.", "You eat 4.66 on day 1 and 0.46 on day 5.", "You eat 4.50 on day 1 and 0.51 on day 5.", "You eat 4.34 on day 1 and 0.56 on day 5.", "You eat 4.18 on day 1 and 0.62 on day 5.", "You eat 4.03 on day 1 and 0.68 on day 5.", "You eat 3.89 on day 1 and 0.74 on day 5.", "You eat 3.74 on day 1 and 0.80 on day 5.", "You eat 3.61 on day 1 and 0.87 on day 5.", "You eat 3.47 on day 1 and 0.93 on day 5.", "You eat 3.34 on day 1 and 1.00 on day 5.", "You eat 3.22 on day 1 and 1.07 on day 5.", "You eat 3.09 on day 1 and 1.14 on day 5.", "You eat 2.97 on day 1 and 1.22 on day 5.", "You eat 2.86 on day 1 and 1.29 on day 5.", "You eat 2.75 on day 1 and 1.37 on day 5.", "You eat 2.64 on day 1 and 1.45 on day 5.", "You eat 2.54 on day 1 and 1.52 on day 5.", "You eat 2.44 on day 1 and 1.60 on day 5.", "You eat 2.35 on day 1 and 1.68 on day 5.", "You eat 2.25 on day 1 and 1.76 on day 5.", "You eat 2.17 on day 1 and 1.84 on day 5.", "You eat 2.08 on day 1 and 1.92 on day 5.", "You eat 2.00 on day 1 and 2.00 on day 5."]}</script></div>
</div>
</div>

The less tomorrow counts, the more you eat today. These numbers come from the formula in the next section.

## Check with the formula

This small problem has a formula. With `n` days left, eat this share of the cake: (1 − 0.9) ÷ (1 − 0.9ⁿ).

```python
for n in [2, 3, 4, 5]:
    print(n, round(10 * (1 - 0.9) / (1 - 0.9 ** n), 2))
```

**You should see** the same four numbers: 5.26, 3.69, 2.91 and 2.44.

Why not simply try every plan? With this grid there are more than **41 billion** ways to divide the cake over five days. Working backwards needs about 2 million small calculations.

## Practise

**1. Fill in the blanks.** With two days left and a cake of size 5, how much do you eat? `plans[0]` is the plan for two days left.

```text
position = ___
print(round(sizes[position] - sizes[plans[0][___]], 2))
```

<details><summary>Hint</summary>

Position 250 is size 2.5. Which position is size 5?

</details>

<details><summary>Solution 1</summary>

```python
position = 500
print(round(sizes[position] - sizes[plans[0][position]], 2))
```

You should see `2.63`, half of 5.26. Half the cake, half the piece.

</details>

**2. Change it.** You are impatient: tomorrow counts only 50 percent. Will you eat more or less on the first of five days? Guess, then calculate.

<details><summary>Solution 2</summary>

```python
value = value_last_day
for days_left in [2, 3, 4, 5]:
    value, leave = one_day_earlier(value, patience=0.5)
print(round(10 - sizes[leave[1000]], 2))
```

You should see `5.16` instead of 2.44: more than half of the cake on the first day.

</details>

**3. Write it yourself.** Check the 5.16 with the formula.

<details><summary>Solution 3</summary>

```python
print(round(10 * (1 - 0.5) / (1 - 0.5 ** 5), 2))
```

You should see `5.16`.

</details>

## Common problems

**The results are shifted by one day.** You mixed up "today" and "tomorrow". Solve the last two days by hand and compare.

**You eat more than there is.** The code allows impossible choices. Here `sizes[:i]` makes sure that you can only leave less than you have.

**Everything is `-inf`.** There are more days than pieces on the grid, or you started at position 0.

**The numbers are close to the formula, but not equal.** You can only choose sizes that are on the grid. A finer grid helps. Lesson 4.4 shows how to check this.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Start on the last day, where the choice is easy.
- Value = the best you can still get from here.
- Backwards to find the choices, forwards to see the path.
