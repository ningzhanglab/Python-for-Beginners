# 2.4 Is 1.87 the true effect?

*Draft for review. Not published. All data on this page are made up.*

**Before this page:** you can fit a regression and add a control (Lesson 2.3).

## You will learn

- Make your own data in which you know the right answer.
- See what happens when an important variable is left out.
- Repeat an experiment 1,000 times.

## Why it matters

With real data you never see the true effect, so you cannot check your method against it. With data you make yourself, you can. You choose the answer first, then see whether the regression finds it.

## The idea

People with more **ability** may study longer **and** earn more. Suppose we cannot see ability. Then education may get credit that belongs to ability.

```text
ability  →  more education
ability  →  higher wage
education  →  higher wage   (this is the effect we want)
```

## Make people

A computer can draw random numbers. Try it:

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

rng = np.random.default_rng(42)
print(rng.normal(size=3).round(2))
```

**You should see** `[ 0.3  -1.04  0.75]`. These numbers are spread around 0. The number 42 is the **seed**, the starting point. With the same seed, everyone gets the same "random" numbers. Any number will do.

Now build 200 people. **We decide that one more year of education adds exactly 1.50 dollars.**

```python
def make_people(n):
    ability = rng.normal(size=n)
    years = 14 + ability + rng.normal(size=n)
    luck = rng.normal(scale=3, size=n)
    wage = 2 + 1.5 * years + 2 * ability + luck
    return pd.DataFrame({
        "ability": ability,
        "years": years,
        "wage": wage,
    })

rng = np.random.default_rng(42)
people = make_people(200)
print(people.head().round(2))
```

| Line | In words |
| --- | --- |
| `ability = ...` | Everyone gets some ability, around 0 |
| `years = 14 + ability + ...` | People with more ability study longer, plus some luck |
| `luck = ...` | Everything else that moves wages |
| `wage = 2 + 1.5 * years + 2 * ability + luck` | Education adds 1.5 per year, ability adds 2, plus luck |

`scale=3` makes the luck in wages larger. `size=n` asks for one number per person. The function uses the `rng` that you made outside it, so set `rng` first.

## Leave ability out

**Guess first.** The true effect is 1.50. Will the regression give 1.50, more, or less?

```python
short = smf.ols("wage ~ years", data=people).fit()
full = smf.ols("wage ~ years + ability", data=people).fit()
print(round(short.params["years"], 2))
print(round(full.params["years"], 2))
```

**You should see** `2.33` without ability and `1.59` with it. The first is far too high. The second is close to 1.50, but not equal. Is that bad luck or a bad method? One sample cannot tell you.

## Repeat it 1,000 times

**Plan in words:**

1. Make a new group of 200 people.
2. Fit both models and keep both slopes.
3. Do this 1,000 times.
4. Look at the average slope of each model.

```python
rng = np.random.default_rng(42)
short_slopes = []
full_slopes = []

for i in range(1000):
    people = make_people(200)
    short = smf.ols("wage ~ years", data=people).fit()
    full = smf.ols("wage ~ years + ability", data=people).fit()
    short_slopes.append(short.params["years"])
    full_slopes.append(full.params["years"])

print(
    round(np.mean(short_slopes), 2),
    round(np.mean(full_slopes), 2),
)
```

`range(1000)` counts from 0 to 999, so the loop runs 1,000 times. It may take a few seconds.

**You should see** `2.51 1.5`: the model without ability is wrong **on average**. The other is right on average.

<div data-econ-kit>
<div class="work" id="demo">
<fieldset class="choice"><legend>Is ability in the model?</legend>
<label><input type="radio" name="code" value="a" checked> Left out</label><label><input type="radio" name="code" value="b"> Included</label></fieldset>
<div class="result" aria-live="polite"><div class="view a"><span class="figure">2.51</span><span>average slope over 1,000 samples</span></div>
<div class="view b"><span class="figure">1.50</span><span>average slope over 1,000 samples</span></div></div>
</div>
<p class="say a">We put 1.50 into the data, and the regression finds <span class="live">2.51</span>. Education gets credit that belongs to ability.</p>
<p class="say b">We put 1.50 into the data, and the regression finds <span class="live">1.50</span>. Single samples still vary.</p>
</div>

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.hist(
    short_slopes, bins=30, alpha=0.6, label="Ability left out"
)
ax.hist(
    full_slopes, bins=30, alpha=0.6, label="Ability included"
)
ax.axvline(1.5, color="black", label="True effect")
ax.set_xlabel("Estimated effect of one year of education")
ax.set_ylabel("Number of samples")
ax.legend()
plt.show()
```

**You should see** two hills. The black line goes through the middle of one and misses the centre of the other by a wide margin. This chart is a **histogram**: each bar counts how many samples gave a slope in that range. `bins` is the number of bars, `axvline` draws the vertical line, and `legend` shows the labels.

The mistake has a name, **omitted variable bias**. It appears when the missing variable is related to both education and wages.

## Would more people help?

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. Ability is still left out. What happens with 2,000 people in each sample instead of 200?</legend>
<div><label><input type="radio" name="more"> The slope comes closer to 1.50</label><p><b>Not quite.</b> More people remove luck. They do not bring back the missing variable.</p></div>
<div><label><input type="radio" name="more"> The slope stays near 2.5, but varies less</label><p class="ok"><b>Yes.</b> You become more certain of the wrong number.</p></div>
<div><label><input type="radio" name="more"> Nothing changes at all</label><p><b>Not quite.</b> The average stays, but the slopes of the samples lie closer together.</p></div></fieldset>
</div>

```python
rng = np.random.default_rng(42)
big_slopes = []
for i in range(300):
    people = make_people(2000)
    short = smf.ols("wage ~ years", data=people).fit()
    big_slopes.append(short.params["years"])

print(round(np.mean(big_slopes), 2))
print(
    round(np.std(short_slopes), 2),
    round(np.std(big_slopes), 2),
)
```

**You should see** a mean of `2.5`, still wrong. The spread falls from `0.17` to `0.05`. **More data make you more certain, but they do not repair a missing variable.** You only become more certain of the wrong number.

## Now the secret of our survey

The wage survey you have used since Lesson 1.3 is made up too. Its author, who writes this tutorial, chose the true effect of one year of education: **1.00 dollar**, not 1.87.

The program that made the survey also gave each person an ability, and then left it out of the file. When we put ability and age back into the regression for the same 246 people, the slope falls from 1.87 to about 1.10, close to the truth.

You did nothing wrong in Lesson 2.3. The number 1.87 is a correct **description** of that sample. It is not the **effect** of education.

## What to do with real data

You usually cannot add ability, because nobody measured it. You can:

1. Name the most important variable that is missing.
2. Ask how it is related to education, and how to wages.
3. Say in which direction your number is probably wrong.

| Missing variable goes with education | and with wages | Your slope is probably |
| --- | --- | --- |
| more | more | too high |
| more | less | too low |
| less | more | too low |
| less | less | too high |

Some research designs avoid the problem, such as experiments. Fixed effects, in Lesson 2.6, remove part of it.

## Practise

**1. Fill in the blanks.** Show the smallest and the largest slope in `full_slopes`.

```text
print(round(min(___), 2), round(___(full_slopes), 2))
```

<details><summary>Solution 1</summary>

```python
print(round(min(full_slopes), 2), round(max(full_slopes), 2))
```

You should see `0.74 2.3`. Even a correct model can be far off in one sample.

</details>

**2. Change it.** Suppose ability is **not** related to education. Remove `ability` from the line for `years`. Will the short model still be wrong?

<details><summary>Solution 2</summary>

```python
def make_unrelated(n):
    ability = rng.normal(size=n)
    years = 14 + rng.normal(size=n)
    luck = rng.normal(scale=3, size=n)
    wage = 2 + 1.5 * years + 2 * ability + luck
    return pd.DataFrame({
        "ability": ability,
        "years": years,
        "wage": wage,
    })

rng = np.random.default_rng(42)
slopes = []
for i in range(1000):
    people = make_unrelated(200)
    short = smf.ols("wage ~ years", data=people).fit()
    slopes.append(short.params["years"])
print(round(np.mean(slopes), 2))
```

You should see `1.49`. That is 1.50 apart from a little luck. A missing variable does not push this slope up or down when it is not related to education.

</details>

**3. Write it yourself.** Make people whose ability **lowers** their years of education, for example because they start work early. Predict the direction of the mistake with the table above, then check it.

<details><summary>Solution 3</summary>

```python
def make_opposite(n):
    ability = rng.normal(size=n)
    years = 14 - ability + rng.normal(size=n)
    luck = rng.normal(scale=3, size=n)
    wage = 2 + 1.5 * years + 2 * ability + luck
    return pd.DataFrame({
        "ability": ability,
        "years": years,
        "wage": wage,
    })

rng = np.random.default_rng(42)
slopes = []
for i in range(1000):
    people = make_opposite(200)
    short = smf.ols("wage ~ years", data=people).fit()
    slopes.append(short.params["years"])
print(round(np.mean(slopes), 2))
```

You should see `0.48`. Ability goes with less education and higher wages, so the slope is too low.

</details>

## Common problems

**Your numbers differ from this page.** You ran a cell twice, so the random numbers moved on. Run the cell that sets `rng` again, just before the experiment.

**Every round gives the same result.** The seed is set **inside** the loop or the function. Set it once, before the loop.

**One result is not 1.50, so the code must be wrong.** Not necessarily. Single samples vary. Look at the average of many.

**The loop is slow.** Try 50 rounds first. Use 1,000 when everything works.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md) · [How do I write this regression?](quick-regression.md)*

## Remember

- Make data with a known answer to test a method.
- A missing variable matters when it is related to both sides.
- More data do not remove bias.
