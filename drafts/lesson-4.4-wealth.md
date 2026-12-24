# 4.4 Why do equal households end up with unequal savings?

*Draft for review. Not published. All numbers are made up.*

**Before this page:** Lesson 4.3.

## You will learn

- Follow thousands of households at the same time.
- Describe who has how much.
- Check whether your computer result can be trusted.

## Why it matters

So far you followed one household. Economists often ask about everyone: how many have no savings, and how much do the richest own? This lesson also teaches the most important habit in this part: checking the numbers that a model gives you.

## The model from Lesson 4.3

This cell repeats what you need. One thing is new: you can choose the number of grid points.

```python
import numpy as np

chances = np.array([[0.5, 0.5], [0.1, 0.9]])
patience = 0.95
interest = 0.03
incomes = [0.4, 1.0]

def solve_household(points, top=6):
    savings = np.linspace(0, top, points)
    utility = []
    for income in incomes:
        available = (1 + interest) * savings + income
        spending = available.reshape(-1, 1) - savings
        table = np.full(spending.shape, -np.inf)
        table[spending > 0] = np.log(spending[spending > 0])
        utility.append(table)

    value = np.zeros((points, 2))
    for rounds in range(2000):
        new_value = np.zeros(value.shape)
        choice = np.zeros(value.shape, dtype=int)
        for job in [0, 1]:
            expected = value @ chances[job]
            total = utility[job] + patience * expected
            new_value[:, job] = total.max(axis=1)
            choice[:, job] = total.argmax(axis=1)
        if np.abs(new_value - value).max() < 0.000001:
            return savings, choice
        value = new_value
    raise RuntimeError("The value did not become stable")

savings, choice = solve_household(400)
```

## Follow 5,000 households

All households are **exactly equal**: the same income, the same patience, the same rule. They all start with a job and without savings. Only their luck differs.

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. Will they all end up with about the same savings?</legend>
<div><label><input type="radio" name="equal"> Yes, because they all follow the same rule</label><p><b>Not quite.</b> The rule is the same, but it reacts to luck. And luck differs.</p></div>
<div><label><input type="radio" name="equal"> No, some will have none and some a lot</label><p class="ok"><b>Yes.</b> Those who lose their job use up their savings. Those who keep it build them up.</p></div></fieldset>
</div>

```python
def simulate(
    savings, choice, households=5000, periods=500, seed=1
):
    rng = np.random.default_rng(seed)
    position = np.zeros(households, dtype=int)
    job = np.ones(households, dtype=int)
    averages = []
    for t in range(periods):
        position = choice[position, job]
        averages.append(savings[position].mean())
        luck = rng.random(households)
        job = (luck < chances[job, 1]).astype(int)
    return savings[position], job, averages

wealth, job, averages = simulate(savings, choice)
print(wealth.shape, round((job == 0).mean(), 3))
```

There is no loop over households. `position` holds 5,000 numbers, and one line looks up all 5,000 choices at once:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="Replace the old positions with the new ones.">position =</button><button class="token" data-explain="The rule from the model: a table that says how much to keep.">choice[</button><button class="token" data-explain="The row: how much each household has now. These are 5,000 row numbers.">position,</button><button class="token" data-explain="The column: 0 without a job, 1 with a job. One for each household.">job]</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>
 `(...).astype(int)` turns yes and no into 1 and 0.

**You should see** `(5000,) 0.166`. The share without a job is close to one in six, 0.167, as it should be. That is a first check.

## Who has how much?

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.hist(wealth, bins=30)
ax.set_xlabel("Savings")
ax.set_ylabel("Number of households")
ax.set_title("5,000 equal households after 500 periods")
plt.show()
```

**You should see** households spread from zero to about 0.9, with many near the top of that range.

```python
ordered = np.sort(wealth)
print("average", round(wealth.mean(), 2))
print("without savings", round((wealth == 0).mean(), 3))
print(
    "poorest half owns",
    round(ordered[:2500].sum() / ordered.sum(), 2),
)
print(
    "richest tenth owns",
    round(ordered[-500:].sum() / ordered.sum(), 2),
)
```

`np.sort` puts the smallest first. `[:2500]` takes the first half and `[-500:]` the last 500.

**You should see:**

| | |
| --- | --- |
| Average savings | 0.54 |
| Share of households without savings | 0.053 |
| Share owned by the poorest half | 0.29 |
| Share owned by the richest tenth | 0.16 |

**Equal people with equal rules end up unequal, only because of luck.** Those near the top have had a job for a long time. Those at zero have just been through a bad stretch.

## Be honest about the model

In real countries, wealth is far more unequal. In the United States, for example, the richest tenth of households owned about two thirds of all wealth in 2026, according to the [Federal Reserve](https://www.federalreserve.gov/releases/z1/dataviz/dfa). In our model it owns about one sixth.

So this model explains **one** reason for inequality, and only a small part of the whole. It leaves out differences in pay, inheritance, businesses, house prices and much more. That is not a failure. It tells you that job risk of this kind cannot be the main explanation.

## Can you trust the numbers?

A computer always gives you an answer. Before you use it, change the things that should **not** matter. The answer should stay almost the same.

**Check 1. More grid points.**

```python
for points in [50, 100, 200, 400, 800]:
    test_savings, test_choice = solve_household(points)
    test_wealth, _, _ = simulate(test_savings, test_choice)
    print(
        points,
        round(test_wealth.mean(), 3),
        round((test_wealth == 0).mean(), 3),
    )
```

`_` is a name for results that you do not need.

**You should see:**

| Grid points | Average savings | Without savings |
| --- | --- | --- |
| 50 | 0.549 | 0.064 |
| 100 | 0.505 | 0.059 |
| 200 | 0.535 | 0.058 |
| 400 | 0.538 | 0.053 |
| 800 | 0.536 | 0.053 |

With 50 or 100 points the average still jumps around. From 200 points on it hardly moves. So 400 points are enough **for this question**.

**Check 2. More time.** Has the average settled down?

```python
fig, ax = plt.subplots()
ax.plot(averages)
ax.set_xlabel("Period")
ax.set_ylabel("Average savings")
plt.show()
```

**You should see** a quick rise in the first periods, then a line that only wobbles a little. 500 periods are enough.

**Check 3. Other luck.**

```python
for seed in [1, 2, 3]:
    test_wealth, _, _ = simulate(savings, choice, seed=seed)
    print(seed, round(test_wealth.mean(), 3))
```

**You should see** `0.538`, `0.541` and `0.544`. The differences are small, so 5,000 households are enough. They also tell you how many digits to report: "about 0.54", not "0.5381".

**Check 4. The edge of the grid.**

```python
print(round(wealth.max(), 2), savings.max())
```

**You should see** `0.89 6.0`. Nobody comes near the highest amount, 6.

### Pattern card: before you trust a model

| Change this | The answer should |
| --- | --- |
| Twice as many grid points | hardly move |
| Twice as much time | hardly move |
| Another seed | hardly move |
| A higher top of the grid | hardly move |
| Turn off the risk | go back to the simple model |

If one of them moves the answer, repair that first.

## Practise

**1. Fill in the blanks.** What share of households has savings below 0.3?

```text
print(round((wealth < ___).___(), 2))
```

<details><summary>Solution 1</summary>

```python
print(round((wealth < 0.3).mean(), 2))
```

You should see `0.21`. The mean of yes/no answers is the share of yes.

</details>

**2. Compare two groups.** What are the average savings of households with and without a job?

<details><summary>Solution 2</summary>

```python
print(
    round(wealth[job == 1].mean(), 2),
    round(wealth[job == 0].mean(), 2),
)
```

You should see `0.57 0.39`. In this simulation `job` is the situation at the start of the next period. So this group also contains people who have only just lost their job and have not used their savings yet.

</details>

**3. Write it yourself.** Double the number of periods to 1,000 and compare the average and the share without savings.

<details><summary>Solution 3</summary>

```python
longer, _, _ = simulate(savings, choice, periods=1000)
print(round(longer.mean(), 3), round((longer == 0).mean(), 3))
```

You should see `0.546 0.056`, close to the results after 500 periods.

</details>

## Common problems

**Each run gives different numbers.** Set the <span data-econ-kit><span class="gloss"><button type="button" aria-describedby="g-seed">seed</button><span class="tip" role="tooltip" id="g-seed">The starting point for random numbers. The same seed gives the same numbers.</span></span></span>. Then try a few other seeds to see how large the differences are.

**The result depends on where the households start.** The simulation is too short. Draw the average over time and wait until it is flat.

**Many households have the same amount.** They sit on the same grid point. This is normal; more points make it finer.

**It becomes very slow with more points.** Twice as many points means four times as many combinations. Stop when the answer no longer moves. More: [How many grid points do I need?](topic-grid-points.md)

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Luck alone makes equal households unequal.
- Report what the model leaves out.
- A result counts only if it survives twice the grid, twice the time and another seed.

## Now use your own question

You have finished Part 4. Change **one** thing in the savings model, for example the interest rate, the patience or the income without a job.

1. Before you run it, write down what you expect and why.
2. Run it, and draw the old and the new result in one chart.
3. Do the four checks.
4. Explain where you were right and where you were not.

**You will have** one chart, one explanation and one table of checks. That is the core of a small research project.

## Where to go from here

This part left out a lot on purpose: prices and wages that react to people's choices, shocks that hit everyone at once, better methods than a simple grid, and models that are fitted to data. When you need them, these free sites go further:

- [QuantEcon](https://quantecon.org/): lectures on economic models with Python, from first steps to research level.
- [Econ-ARK](https://econ-ark.org/): tools for models in which households differ.
