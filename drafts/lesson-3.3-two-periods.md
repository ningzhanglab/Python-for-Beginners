# 3.3 How much should I spend today?

*Draft for review. Not published. All numbers are made up.*

**Before this page:** you can search for a price (Lesson 3.2).

## You will learn

- Write a choice as a number that you want to make as large as possible.
- Find the best choice in three ways.
- See what happens when a limit stops you.

## Why it matters

Many models in economics are about choices: how much to save, work or invest. The computer can find the best one if you tell it what is good, and what is possible.

## The problem

You live for two periods, "today" and "tomorrow".

- You earn 60 today and 40 tomorrow.
- What you save earns 3 percent interest.
- Tomorrow matters a little less to you than today: it counts 95 percent.

If you spend `c1` today, then tomorrow you can spend

(60 − c1) × 1.03 + 40.

## What is "good"?

Extra spending is always nice, but the first dollars matter most. The logarithm has this shape:

```python
import numpy as np

print(np.log(20) - np.log(10))
print(np.log(100) - np.log(90))
```

**You should see** about `0.69` and `0.11`. Ten more dollars are worth much more when you have 10 than when you have 90. Economists call this measure of "good" **utility**.

Now write the whole problem as one function of one choice:

```python
def tomorrow(c1, y1=60, y2=40):
    return (y1 - c1) * 1.03 + y2

def total_utility(c1, y1=60, y2=40):
    return np.log(c1) + 0.95 * np.log(tomorrow(c1, y1, y2))
```

`y1=60` is a **default**: the function uses 60 unless you say otherwise.

**Guess first.** You earn 60 today. Is it best to spend all 60?

```python
print(tomorrow(60), total_utility(60).round(4))
print(tomorrow(50), total_utility(50).round(4))
```

**You should see** that spending 50 gives a slightly larger total. A little saving helps.

## Which choices are possible?

Spending must be above zero in **both** periods. You could borrow against tomorrow's income, but at most until nothing is left for tomorrow: 60 + 40 ÷ 1.03 = 98.83. So `c1` lies between 0 and 98.83.

## Way 1. Try every whole dollar

```python
choices = np.arange(1, 99)
values = total_utility(choices)
print(choices[values.argmax()])
```

**You should see** `51`. `.argmax()` gives the position of the largest number.

Draw it. A picture shows whether the best point is a real peak:

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot(choices, values)
ax.axvline(51, linestyle="--", color="black")
ax.set_xlabel("Spending today")
ax.set_ylabel("Total utility")
plt.show()
```

**You should see** a hill that is very flat at the top. Around the best choice, a small mistake costs almost nothing.

## Way 2. Zoom in

**Plan in words:**

1. Try 11 evenly spaced choices.
2. Find the best one.
3. Keep only the part between its two neighbours.
4. Repeat.

```python
def zoom_in(f, low, high, rounds=20):
    for i in range(rounds):
        grid = np.linspace(low, high, 11)
        best = f(grid).argmax()
        low = grid[max(best - 1, 0)]
        high = grid[min(best + 1, 10)]
    return (low + high) / 2

print(round(zoom_in(total_utility, 1, 98), 2))
```

The line that moves the low end is the hardest one:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="This is the new low end of the range.">low =</button><button class="token" data-explain="Take a number out of the list of 11 choices. The position goes inside the brackets.">grid[</button></div>
<div class="tokens"><button class="token" data-explain="Take the larger of two numbers.">max(</button><button class="token" data-explain="The position just left of the best choice.">best - 1,</button><button class="token" data-explain="But never go below position 0. If the best choice is already the first one, stay there.">0)]</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

`max(best - 1, 0)` and `min(best + 1, 10)` make sure that we do not step outside the list of 11 positions, 0 to 10.

**You should see** `50.68`. Each round keeps at most one fifth of the range.

**When does this work?** When there is **one** hill. With several hills you may climb the wrong one. That is why you draw first.

## Way 3. Use a ready-made tool

The tool looks for the **smallest** value. The largest value of f is where −f is smallest, so put a minus sign in front.

```python
from scipy.optimize import minimize_scalar

result = minimize_scalar(
    lambda c1: -total_utility(c1),
    bounds=(1, 98),
    method="bounded",
)
print(round(result.x, 2))
```

**You should see** `50.68`. `lambda c1: ...` is a short way to write a function without giving it a name: `c1` goes in, and the part after the colon comes out.

### Pattern card: find the best choice

```text
minimize_scalar(
    lambda x: -goal(x),
    bounds=(lowest, highest),
    method="bounded",
)
```

| Blank | What you put there |
| --- | --- |
| `goal` | The function you want to make large |
| `lowest`, `highest` | The choices that are possible |
| `-` | Needed because the tool looks for the smallest value |

The answer is in `result.x`.

## Check with the formula

This problem still has a formula. The best spending today is lifetime income divided by 1.95:

```python
best = (60 + 40 / 1.03) / 1.95
print(round(best, 2))
print(round(60 - best, 2), round(tomorrow(best), 2))
```

**You should see** `50.68`: ways 2 and 3 agree with the formula, and way 1 came as close as whole dollars allow. You save `9.32` and can spend `49.59` tomorrow. Your income is 60 and 40, but your **spending** is almost equal in both periods. That is the point of saving.

## What if you cannot borrow?

Now swap the incomes: 40 today and 60 tomorrow.

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. You earn 40 today and 60 tomorrow. What would you like to do?</legend>
<div><label><input type="radio" name="swap"> Save some of the 40</label><p><b>Not quite.</b> You will have more tomorrow than today. Saving would make the two periods even less equal.</p></div>
<div><label><input type="radio" name="swap"> Spend exactly 40</label><p><b>Not quite.</b> You could, but a little more today is worth more to you than the same amount tomorrow.</p></div>
<div><label><input type="radio" name="swap"> Borrow, and spend more than 40</label><p class="ok"><b>Yes.</b> You like your spending to be about equal in both periods.</p></div></fieldset>
</div>

```python
def swapped(c1):
    return total_utility(c1, y1=40, y2=60)

free = zoom_in(swapped, 1, 98)
print(round(free, 2), round(40 - free, 2))
```

**You should see** `50.39 -10.39`. You want to spend more than you earn, so you **borrow** 10.39.

Suppose nobody lends to you. Then `c1` cannot be more than 40:

```python
limited = zoom_in(swapped, 1, 40)
print(round(limited, 2))
print(round(tomorrow(limited, 40, 60), 2))
```

**You should see** `40.0` and `60.0`. You spend everything you have. The best choice is now at the **edge** of what is possible: you would like to move further, but you cannot. This is called a **borrowing constraint**, and it returns in Part 4.

<div data-econ-kit>
<div class="tabs"><p class="lab">You earn 40 today and 60 tomorrow</p><fieldset><legend class="sr">You earn 40 today and 60 tomorrow</legend><label><input type="radio" name="borrow" value="a" checked>You can borrow</label><label><input type="radio" name="borrow" value="b">Nobody lends to you</label></fieldset>
<div class="pa"><p>Spend 50.39 today. You borrow 10.39 and pay it back tomorrow with interest. That leaves 49.30 to spend tomorrow. The two periods are almost equal.</p></div>
<div class="pb"><p>Spend 40.00 today and 60.00 tomorrow. Spending jumps with your income, although you would like it to be even.</p></div></div>
</div>

## Practise

**1. Fill in the blanks.** Income is 80 today and 20 tomorrow. How much do you save?

```text
best = zoom_in(
    lambda c1: total_utility(c1, y1=___, y2=___), 1, 98
)
print(round(80 - best, 2))
```

<details><summary>Solution 1</summary>

```python
best = zoom_in(
    lambda c1: total_utility(c1, y1=80, y2=20), 1, 98
)
print(round(80 - best, 2))
```

You should see `29.02`. The more uneven your income, the more you save.

</details>

**2. Change it.** You are impatient: tomorrow counts only 50 percent. Will you spend more or less today? Use incomes of 60 and 40.

<details><summary>Solution 2</summary>

```python
def impatient(c1):
    return np.log(c1) + 0.5 * np.log(tomorrow(c1))

print(round(zoom_in(impatient, 1, 98), 2))
```

You should see `65.89`: more than your income today, so you borrow.

</details>

**3. Write it yourself.** Nobody can borrow. Find spending today for incomes today of 20, 40, 60 and 80, always with 40 tomorrow. For which incomes does the limit matter?

<details><summary>Solution 3</summary>

```python
for income in [20, 40, 60, 80]:
    best = zoom_in(
        lambda c1: total_utility(c1, y1=income, y2=40),
        1,
        income,
    )
    print(income, round(best, 2))
```

You should see 20.0, 40.0, 50.68 and 60.94. The limit matters for 20 and 40, where spending equals income. At 40 you would borrow only a little, because tomorrow counts slightly less than today.

</details>

## Common problems

**You get the worst choice, or one at the edge.** You forgot the minus sign for `minimize_scalar`.

**`nan` or `-inf`, with a `RuntimeWarning`.** Spending became zero or negative, and the logarithm does not exist there. Make the range of choices smaller.

**The answer is exactly at the edge.** Either a real limit stops you, or your range was too small. Make the range wider. If the answer moves, the range was the problem.

**Different methods give slightly different answers.** Near the top the hill is flat, so tiny differences do not matter. Large differences do: draw the function.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Say what is good, and what is possible. Then search.
- Draw first: is there one hill?
- An answer at the edge needs an explanation.
