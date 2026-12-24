# 4.3 Why do people save when their job is not safe?

*Draft for review. Not published. All numbers are made up.*

**Before this page:** Lesson 4.2.

## You will learn

- Describe a job that can be lost and found again.
- Calculate the value of an uncertain future.
- Measure how much people save only because of risk.

## Why it matters

In Lesson 4.2 income was completely safe, and the household spent all its savings. Many real households keep a reserve. One reason is risk: a bad year hurts more than a good year helps.

## A job that comes and goes

A household is either **unemployed** or **employed**. Each period this can change:

| Now | Next period unemployed | Next period employed |
| --- | --- | --- |
| Unemployed | 0.5 | 0.5 |
| Employed | 0.1 | 0.9 |

Read it row by row: someone with a job loses it with a chance of 10 percent. Each **row** must add up to 1.

```python
import numpy as np

chances = np.array([
    [0.5, 0.5],
    [0.1, 0.9],
])
print(chances.sum(axis=1))
```

**You should see** `[1. 1.]`. In textbooks this table is called a **Markov chain**. Position 0 means unemployed and position 1 means employed.

**How many are unemployed in the long run?** In a stable economy, as many people lose a job as find one: 0.1 × employed = 0.5 × unemployed. So one in six people is unemployed.

## Income with and without a job

We want to change the **risk** but not the **average** income. Otherwise we would compare rich with poor. So the average stays at 0.9, as in Lesson 4.2:

```python
def income_with_job(
    income_without_job, unemployed_share=1/6, average=0.9
):
    from_unemployed = unemployed_share * income_without_job
    return (average - from_unemployed) / (1 - unemployed_share)

for low in [0.9, 0.7, 0.4, 0.1]:
    print(low, round(income_with_job(low), 2))
```

**You should see** `0.9`, `0.94`, `1.0` and `1.06`. The less you get without a job, the more you get with one, so that the average is the same.

## The value of an uncertain future

Suppose some amount of savings is worth 2 to you if you have a job next period, and only 1 if you do not. You have a job today. What is it worth to you **now**?

Use the chances 0.1 and 0.9:

```python
future = np.array([1, 2])
print(round(future @ chances[1], 2))
print(round(future @ chances[0], 2))
```

**You should see** `1.9` with a job today and `1.5` without one. This average is called the **expected value**. It is the only new part of the model:

> value now = the best of ( utility now + patience × **expected** value of what you keep )

## Solve it

Now there are two lists of values, one for each job situation. They are the two **columns** of one table.

```python
savings = np.linspace(0, 8, 400)
patience = 0.95
interest = 0.03

def solve_household(low, chances, unemployed_share=1/6):
    incomes = [low, income_with_job(low, unemployed_share)]
    utility = []
    for income in incomes:
        available = (1 + interest) * savings + income
        spending = available.reshape(-1, 1) - savings
        table = np.full(spending.shape, -np.inf)
        table[spending > 0] = np.log(spending[spending > 0])
        utility.append(table)

    value = np.zeros((len(savings), 2))
    for rounds in range(2000):
        new_value = np.zeros(value.shape)
        choice = np.zeros(value.shape, dtype=int)
        for job in [0, 1]:
            expected = value @ chances[job]
            total = utility[job] + patience * expected
            new_value[:, job] = total.max(axis=1)
            choice[:, job] = total.argmax(axis=1)
        if np.abs(new_value - value).max() < 0.000001:
            return choice
        value = new_value
    raise RuntimeError("The value did not become stable")

choice = solve_household(0.4, chances)
print(choice.shape)
```

It is long, but you know every part:

| Part | Where you met it |
| --- | --- |
| The utility table | Lesson 4.2, now once for each income |
| Repeat until stable | Lesson 3.4 |
| `value @ chances[job]` | The expected value from above |
| `new_value[:, job]` | Column number `job`, all rows |

**You should see** `(400, 2)`: a best choice for each amount of savings, with and without a job.

## Check it first

With no risk at all, we must get the answer of Lesson 4.2: the household keeps nothing. "No risk" means the same income, 0.9, in both situations.

```python
no_risk = solve_household(0.9, chances)
print(no_risk[0], (no_risk[:, 0] == no_risk[:, 1]).all())
```

**You should see** `[0 0] True`: a household without savings starts none, and the job makes no difference. **Always test a larger model by turning it back into a smaller one.**

## Follow one household

```python
import matplotlib.pyplot as plt

def follow(choice, chances, periods=100000):
    rng = np.random.default_rng(1)
    luck = rng.random(periods)
    position = 0
    job = 1
    history = np.zeros(periods)
    for t in range(periods):
        position = choice[position, job]
        history[t] = savings[position]
        if luck[t] < chances[job, 1]:
            job = 1
        else:
            job = 0
    return history

history = follow(choice, chances)

fig, ax = plt.subplots()
ax.plot(history[:100])
ax.set_xlabel("Period")
ax.set_ylabel("Savings")
plt.show()
```

`rng.random` draws numbers between 0 and 1. A number below 0.9 happens in 90 percent of all cases, so it decides who keeps a job.

**You should see** savings that build up slowly while the household has a job, and drop quickly when it does not. The savings are a buffer.

## How much do people save because of risk?

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. Average income is always 0.9. What happens to average savings when income without a job falls from 0.7 to 0.1?</legend>
<div><label><input type="radio" name="risk"> They stay the same, because average income is the same</label><p><b>Not quite.</b> The average is the same, but a bad period now hurts much more.</p></div>
<div><label><input type="radio" name="risk"> They fall, because poor periods use them up</label><p><b>Not quite.</b> Savings are used in bad periods. But people prepare for that and build up more.</p></div>
<div><label><input type="radio" name="risk"> They rise</label><p class="ok"><b>Yes.</b> The worse a bad period is, the larger the reserve people want.</p></div></fieldset>
</div>

```python
for low in [0.9, 0.7, 0.4, 0.1]:
    history = follow(solve_household(low, chances), chances)
    print(low, round(history.mean(), 2))
```

**You should see:**

| Income without a job | Average savings |
| --- | --- |
| 0.9 (no risk) | 0.0 |
| 0.7 | 0.05 |
| 0.4 | 0.54 |
| 0.1 | 1.65 |

<div data-econ-kit>
<div class="work" id="demo">
<fieldset class="choice"><legend>What is income like?</legend>
<label><input type="radio" name="code" value="a" checked> Always the same</label><label><input type="radio" name="code" value="b"> Uncertain</label></fieldset>
<div class="result" aria-live="polite"><div class="view a"><span class="figure">0.00</span><span>average savings, with an income of 0.9 every period</span></div>
<div class="view b"><span class="figure">0.54</span><span>average savings, with an income of 1.0 with a job and 0.4 without</span></div></div>
</div>
<p class="say a">With a safe income, average savings are <span class="live">0.00</span>. There is nothing to prepare for.</p>
<p class="say b">With an uncertain income, average savings are <span class="live">0.54</span>. Average income is still 0.9.</p>
</div>

The household is just as patient, and its average income is the same. **Only the risk changed.** Saving for this reason is called **precautionary saving**.

It also shows the other side of unemployment benefits. In this model, better benefits mean that people need fewer savings of their own. The model says nothing about how benefits are paid for, or whether they change the search for a job.

## Practise

**1. Fill in the blanks.** Someone is unemployed today. With a job next period, their savings are worth 3; without one, they are worth 1. What is the expected value?

```text
print(round(np.array([___, ___]) @ chances[___], 2))
```

<details><summary>Solution 1</summary>

```python
print(round(np.array([1, 3]) @ chances[0], 2))
```

You should see `2.0`. The order matters: unemployed first, employed second.

</details>

**2. Read the rule.** Compare two households with savings of 1. One has a job, the other does not. How much does each keep for next period? Use income without a job of 0.4.

<details><summary>Solution 2</summary>

```python
position = np.abs(savings - 1).argmin()
print(
    round(savings[position], 2),
    savings[choice[position]].round(2),
)
```

You should see `1.0 [0.56 0.98]`. The first number after the bracket is without a job. That household uses its savings. The household with a job keeps almost everything.

</details>

**3. Write it yourself.** Unemployment now lasts **longer** but happens **less often**: use `[[0.8, 0.2], [0.04, 0.96]]`. The share of unemployed is still one in six. Do people save more or less? Write down your reason first.

<details><summary>Solution 3</summary>

```python
long_spells = np.array([[0.8, 0.2], [0.04, 0.96]])
choice = solve_household(0.4, long_spells)
history = follow(choice, long_spells)
print(round(history.mean(), 2))
```

You should see `0.42`, less than 0.54. This surprises many people. Two things happen at once:

| Change | Average savings, about |
| --- | --- |
| Starting point | 0.54 |
| Unemployment lasts longer, just as often | 0.87 |
| Unemployment happens less often, just as long | 0.25 |
| Both together | 0.42 |

Longer unemployment is a reason to save more. A smaller chance of losing the job is a reason to save less. Here the second is stronger. (In the two middle rows, incomes stay at 0.4 and 1.0, so the average income changes a little.)

</details>

## Common problems

**The chances look right, but the result is strange.** Check that each **row** adds up to 1, not each column. Then check the order: position 0 is unemployed in every list.

**Average income changed too.** You lowered income without a job but forgot to raise income with a job. Then you mix two effects.

**Savings depend on the starting point.** Follow the household for longer. One hundred periods are not enough for a stable average.

**Your averages differ a little from this page.** With another seed, small differences in the last digit are normal.

**The code is long and you are lost.** Print the shape of each table and say what rows and columns mean. Then solve it with 5 grid points and look at the numbers.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Rows of chances add up to 1.
- Expected value: weigh each future by its chance.
- Change one thing at a time. Here: the risk, not the average.
- Turn the model back into the simple case to test it.
