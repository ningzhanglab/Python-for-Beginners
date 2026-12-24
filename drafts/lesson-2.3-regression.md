# 2.3 How much more do people earn with one more year of education?

*Draft for review. Not published. The survey is made up.*

**Before this page:** you can build one sample and describe it (Lesson 2.2).

## You will learn

- Fit a line and read its slope.
- Add a control variable and say what changes.
- Write a sentence that does not claim too much.

## Why it matters

A regression summarises a cloud of points in a few numbers. The code is one line. Reading the numbers correctly is the real skill.

## Start with a line you can see

```python
import pandas as pd
import statsmodels.formula.api as smf

small = pd.DataFrame(
    {"years": [12, 14, 16, 18], "wage": [15, 19, 23, 27]}
)
model = smf.ols("wage ~ years", data=small).fit()
print(model.params.round(2))
```

**Guess first.** Two more years go with 4 more dollars. What is the difference for one year?

**You should see** `years 2.0` and `Intercept -9.0`. The **slope** 2.0 is the difference in wage for one more year. The **intercept** is where the line would be at zero years. Nobody here has zero years, so it has no useful meaning.

### Pattern card: fit a regression

```text
smf.ols("outcome ~ x1 + x2", data=table).fit()
```

| Blank | What you put there |
| --- | --- |
| `outcome` | The column you want to explain |
| `~` | Read it as "explained by". Copy it |
| `x1 + x2` | The columns that explain it. `+` means "and also", not a sum |
| `table` | Your table, no quotes |

<div data-econ-kit>
<div class="row"><aside class="side"><small>Used to Stata?</small><p><code>reg wage years</code> is the same model.</p></aside>
<p>The whole formula is in one pair of quotes. <code>.fit()</code> does the calculation.</p></div>
</div>

A formula with two variables, piece by piece:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="The outcome: what you want to explain.">wage</button><button class="token" data-explain="Read it as “explained by”.">~</button><button class="token" data-explain="The first variable that explains it.">years</button><button class="token" data-explain="“And also age.” The plus sign does not add numbers here.">+ age</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

## Make the sample

*The next cell uses `education-wages.csv`, the survey file from Lesson 1.3.*

This is the sample from Lesson 2.2, in fewer lines.

```python
survey = pd.read_csv("education-wages.csv")
survey["wage"] = survey["hourly_wage"].mask(
    survey["hourly_wage"] == -99
)
years = {
    "secondary": 12,
    "college": 14,
    "university": 16,
    "postgraduate": 18,
}
level = survey["education"].str.strip().str.lower()
survey["educ_years"] = level.map(years)

right_age = survey["age"].between(25, 55)
full_time = survey["hours_per_week"] >= 35
reported = survey["wage"].notna()
sample = survey.loc[right_age & full_time & reported].copy()
assert len(sample) == 246
```

## Draw first, then fit

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.scatter(sample["educ_years"], sample["wage"], alpha=0.4)
ax.set_xlabel("Years of education")
ax.set_ylabel("Hourly wage (dollars)")
plt.show()
```

**Guess first.** Imagine a straight line through the cloud. How much does it rise from 12 to 18 years? Divide by 6.

```python
simple = smf.ols("wage ~ educ_years", data=sample).fit()
print(round(simple.params["educ_years"], 2))
print(int(simple.nobs))
```

**You should see** `1.87` and `246`. `nobs` is the number of people the model used. Check it every time.

**In words:** *Among 246 full-time workers aged 25 to 55 in this made-up survey, one more year of education goes with a wage that is 1.87 dollars an hour higher, on average.*

## How sure are we?

```python
print(simple.conf_int().loc["educ_years"].round(2))
```

**You should see** `1.70` and `2.03`. This is a **95% confidence interval**.

<div data-econ-kit>
<fieldset class="quiz"><legend>What does the 95 percent mean?</legend>
<div><label><input type="radio" name="ci"> 95 percent of people gain between 1.70 and 2.03 dollars</label><p><b>Not quite.</b> The interval is about the slope, not about single people. Their wages differ much more.</p></div>
<div><label><input type="radio" name="ci"> Education is the cause, with 95 percent certainty</label><p><b>Not quite.</b> The interval only covers luck in drawing the sample. It says nothing about causes.</p></div>
<div><label><input type="radio" name="ci"> If we drew many samples and made an interval each time, about 95 in 100 would contain the slope of the whole population</label><p class="ok"><b>Yes.</b> It tells you how well the method works over many samples.</p></div></fieldset>
</div>

Lesson 2.5 looks at when this interval is too narrow.

## Add a control variable

Older workers may differ in both education and wage. Compare people of the **same age**:

```python
with_age = smf.ols("wage ~ educ_years + age", data=sample).fit()
print(with_age.params.round(2))
print(int(with_age.nobs))
```

**Guess first.** Will 1.87 change a lot?

**You should see** `1.90` for education and `0.07` for age, again with 246 people.

| Model | Education | Age | People |
| --- | --- | --- | --- |
| Education only | 1.87 | | 246 |
| Education and age | 1.90 | 0.07 | 246 |

It hardly changed. A control matters when it is related to **both** the outcome and the variable you study. Here, age and education are only weakly related. **Adding a control does not always change the answer, and it does not make the answer a cause.**

## Groups instead of numbers

`educ_years` assumes that every extra year goes with the same difference. To compare the levels themselves, use `C( )`:

```python
levels = smf.ols("wage ~ C(educ_years)", data=sample).fit()
print(levels.params.round(2))
```

**You should see** an intercept of `15.56`, the mean wage at 12 years, then `3.31`, `7.12` and `11.14`. Each number is the difference **from 12 years**, the group that is left out.

## Practise

**1. Fill in the blanks.** Add hours per week to the model with age.

```text
model3 = smf.ols(
    "wage ~ educ_years + age + ___", data=___
).fit()
print(model3.params.round(2))
```

<details><summary>Solution 1</summary>

```python
model3 = smf.ols(
    "wage ~ educ_years + age + hours_per_week", data=sample
).fit()
print(model3.params.round(2))
```

Education is `1.91`, almost the same as before.

</details>

**2. Correct the sentence.** What is wrong with "One more year of education raises wages by 1.87 dollars"?

<details><summary>Solution 2</summary>

"Raises" says that education is the **cause**. The regression only compares different people. They may also differ in ability, family or motivation. Write "goes with a wage that is 1.87 dollars higher, on average", and name the sample.

</details>

**3. Write it yourself.** Fit the simple model for people aged 40 or older only. Report the slope and the number of people.

<details><summary>Solution 3</summary>

```python
older = sample.loc[sample["age"] >= 40]
forty = smf.ols("wage ~ educ_years", data=older).fit()
print(round(forty.params["educ_years"], 2), int(forty.nobs))
```

You should see `1.94 119`. The slope is close to 1.87, but it now rests on 119 people.

</details>

## Common problems

**The model uses fewer people than the table has.** Rows with a missing value are dropped without a message. Compare `model.nobs` with `len(table)`.

**Two models cannot be compared.** They use different people. Fix one sample first, then fit both.

**`PatsyError` or `SyntaxError` in the formula.** A misspelled column gives `PatsyError`. A column name with a space gives `SyntaxError`. Rename it, for example with `table.rename(columns={"hourly wage": "wage"})`.

**There are many coefficients instead of one.** The column is text, so each word became a group. Turn it into numbers if that is what you want.

**A coefficient looks huge or tiny.** Look at the unit. A wage in cents gives a slope 100 times larger than one in dollars.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md) · [How do I write this regression?](quick-regression.md)*

## Remember

- Draw, guess, fit, then check `nobs`.
- The slope is a difference per **one unit** of x. Always name the unit.
- "Goes with", not "causes".
