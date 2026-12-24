# 4.2 What if there is no last day?

*Draft for review. Not published. All numbers are made up.*

**Before this page:** Lesson 4.1.

## You will learn

- Solve a saving problem that goes on and on.
- Read a rule for saving.
- Check a model when you have no formula for all of it.

## Why it matters

A household does not know its last day, and it earns income every period. The cake becomes a savings account. The idea stays the same.

## The problem

Each period a household

- receives an income of 0.9,
- earns 3 percent interest on its savings,
- decides how much to spend and how much to keep.

It cannot borrow. The next period counts 95 percent as much as this one.

spending = 1.03 × savings + 0.9 − savings kept for next period

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. A household starts with savings of 3. What will happen to them?</legend>
<div><label><input type="radio" name="sav"> They grow, because of the interest</label><p><b>Not quite.</b> Interest of 3 percent is not enough. The household values the next period about 5 percent less.</p></div>
<div><label><input type="radio" name="sav"> They stay the same</label><p><b>Not quite.</b> That would need interest that exactly makes up for the waiting.</p></div>
<div><label><input type="radio" name="sav"> They shrink, a little each period</label><p class="ok"><b>Yes.</b> Its income is safe and waiting is not rewarded enough. So it slowly spends what it has.</p></div></fieldset>
</div>

## Where do you start without a last day?

In Lesson 4.1, one more day changed the answer less and less: 5.26, 3.69, 2.91, 2.44. After very many days, one more day hardly changes anything. So:

1. Start with any guess for the value, such as zero.
2. Go one period back, again and again.
3. Stop when the value no longer changes.

This is "repeat until stable" from Lesson 3.4. Only now you do not repeat for one number, but for a whole list.

## Step 1. All possible choices

```python
import numpy as np

income = 0.9
interest = 0.03
patience = 0.95
savings = np.linspace(0, 6, 200)
```

The list starts at 0, because the household cannot borrow. It has 200 possible amounts.

We need the spending for **every** amount of savings now and **every** amount kept. That is a table with 200 rows and 200 columns. Look at a tiny version first:

```python
now = np.array([0, 1, 2]).reshape(-1, 1)
keep = np.array([0, 1, 2])
print(now - keep)
```

**You should see:**

| | keep 0 | keep 1 | keep 2 |
| --- | --- | --- | --- |
| **have 0** | 0 | -1 | -2 |
| **have 1** | 1 | 0 | -1 |
| **have 2** | 2 | 1 | 0 |

`.reshape(-1, 1)` stands the list upright, so that each amount gets its own **row**. NumPy then fills in the whole table.

Now the real one:

```python
available = (1 + interest) * savings + income
spending = available.reshape(-1, 1) - savings

utility = np.full(spending.shape, -np.inf)
possible = spending > 0
utility[possible] = np.log(spending[possible])
print(spending.shape, possible.sum())
```

**You should see** `(200, 200) 25943`. Of 40,000 combinations, only those with positive spending are possible. The others keep `-inf`, so they will never be chosen.

## Step 2. Repeat until stable

```python
def solve(utility, max_rounds=2000):
    value = np.zeros(len(savings))
    for rounds in range(1, max_rounds + 1):
        total = utility + patience * value
        new_value = total.max(axis=1)
        if np.abs(new_value - value).max() < 0.000001:
            return new_value, total.argmax(axis=1), rounds
        value = new_value
    raise RuntimeError("The value did not become stable")

value, choice, rounds = solve(utility)
print(rounds)
```

| Line | In words |
| --- | --- |
| `utility + patience * value` | For each choice: utility now, plus the value of what you keep |
| `.max(axis=1)` | The best in each **row**, so for each amount of savings now |
| `.argmax(axis=1)` | Which choice that was |
| `np.abs(...).max()` | The largest change anywhere in the list |

The first two lines inside the loop do all the work. Read them together:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="The table from Step 1: what you get now. One row for what you have, one column for what you keep.">utility</button><button class="token" data-explain="The next period counts 95 percent.">+ patience</button><button class="token" data-explain="What each amount you keep is worth later. NumPy adds this list to every row of the table.">* value</button></div>
<div class="tokens"><button class="token" data-explain="Take the largest number.">.max(</button><button class="token" data-explain="Look along each row. The result is one number for each amount you have now.">axis=1)</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

**You should see** `227`: the value is stable after 227 rounds. It is the same line as for the cake, "utility now + patience × value of what is left".

## Step 3. Look at the rule

`choice` holds the position of the best savings for next period.

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot(savings, savings[choice], label="Best choice")
ax.plot(savings, savings, linestyle="--", label="Keep the same")
ax.set_xlabel("Savings now")
ax.set_ylabel("Savings next period")
ax.legend()
plt.show()
```

**You should see** the solid line **below** the dashed line. Whatever the household has, it keeps a little less. Its savings shrink.

## Step 4. Follow one household

```python
position = np.abs(savings - 3).argmin()
path = [savings[position]]
for period in range(25):
    position = choice[position]
    path.append(savings[position])

print(np.round(path[:6], 2))
print(path.index(0))
```

**You should see** `[3.02 2.68 2.38 2.08 1.81 1.57]`, then `17`. The start is 3.02 because that is the grid point closest to 3. After 17 periods the savings are gone.

Is this foolish? No. The household earns 3 percent interest, but it counts the next period 5 percent less. Waiting pays too little, so it prefers to spend earlier. Income is also completely safe here. **There is no reason to keep a reserve.** That changes in the next lesson.

## Check a model without a full formula

You cannot look up the whole answer. You can still test parts of it.

**Check 1. A case you can do by hand.** A household without savings spends its income of 0.9 forever. The value of that is log(0.9) ÷ (1 − 0.95):

```python
print(round(value[0], 3), round(np.log(0.9) / 0.05, 3))
```

**You should see** `-2.107 -2.107`.

**Check 2. Does it make sense?** Spending must be positive. Whoever has more should not keep less.

```python
best_spending = spending[np.arange(200), choice]
assert best_spending.min() > 0
assert (np.diff(choice) >= 0).all()
```

`spending[np.arange(200), choice]` takes one number from each row: the best one. `np.diff` gives the difference between neighbours. **You should see** nothing, so both checks pass.

**Check 3. Is the grid large enough?** The household never chooses the highest amount on the list, 6, so the limit does not disturb the answer:

```python
print(choice.max(), len(savings) - 1)
```

**You should see** `184 199`. The largest choice is below the last position, 199.

## Practise

**1. Fill in the blanks.** How much does a household spend when it has savings of about 3?

```text
position = np.abs(savings - ___).argmin()
print(round(best_spending[___], 2))
```

<details><summary>Solution 1</summary>

```python
position = np.abs(savings - 3).argmin()
print(round(best_spending[position], 2))
```

You should see `1.32`: more than its income of 0.9.

</details>

**2. Change it.** The interest rate rises to 4.5 percent. Will the savings last longer or run out sooner? Guess first.

<details><summary>Solution 2</summary>

```python
def periods_until_empty(rate, limit=200):
    available = (1 + rate) * savings + income
    spending = available.reshape(-1, 1) - savings
    utility = np.full(spending.shape, -np.inf)
    utility[spending > 0] = np.log(spending[spending > 0])
    value, choice, rounds = solve(utility)
    position = np.abs(savings - 3).argmin()
    for period in range(limit):
        if position == 0:
            return period
        position = choice[position]
    left = round(savings[position], 2)
    return "never, savings are " + str(left)

print(periods_until_empty(0.03))
print(periods_until_empty(0.045))
```

You should see `17` and `35`. Waiting is rewarded better, so the household spends its savings more slowly.

</details>

**3. Write it yourself.** Try an interest rate of 6 percent. What happens, and why should you not trust the final amount?

<details><summary>Solution 3</summary>

```python
print(periods_until_empty(0.06))
```

You should see `never, savings are 6.0`. Now interest is higher than impatience, so the household wants to save more and more. It only stops at 6 because the **grid** ends there. That is a limit in our code, not in the economics.

</details>

## Common problems

**It is very slow.** You used a loop inside a loop. Get the right answer with 20 grid points first, then use whole tables as above.

**The household stops at the highest amount.** Raise the top of the grid. If the answer moves with it, the old answer was wrong.

**The value never becomes stable.** The patience must be below 1. Print the largest change in each round: it should shrink by about 5 percent each time. More: [Why does my calculation never settle?](topic-not-converging.md)

**`-inf` everywhere.** For some amounts of savings, no choice is possible. Check that every row has at least one positive number.

**The path looks like small stairs.** Only amounts on the grid can be chosen. This is normal. Use more points if it matters.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- No last day: repeat until the value is stable.
- The result is a **rule**: what to do for each amount of savings.
- Check a hand case, check that it makes sense, check the edge of the grid.
