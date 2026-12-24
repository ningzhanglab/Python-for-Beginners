# 2.5 Do 12 rows for one country count as 12 pieces of evidence?

*Draft for review. Not published. The country data are real historical data.*

**Before this page:** you can read a slope and a <span data-econ-kit><span class="gloss"><button type="button" aria-describedby="g-ci">confidence interval</button><span class="tip" role="tooltip" id="g-ci">A range around an estimate. A 95% interval comes from a method that covers the true value in about 95 of 100 samples.</span></span></span> (Lesson 2.3).

## You will learn

- Say what a standard error measures.
- Choose between ordinary, robust and clustered standard errors.
- Report your choice and the number of groups.

## Why it matters

The slope says how large a relationship is. The **standard error** says how much that slope would typically vary from sample to sample. If it is too small, you will be too sure of yourself.

## The data

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

base = (
    "https://raw.githubusercontent.com/ningzhanglab/"
    "Python-for-Beginners/main/data/"
)
world = pd.read_csv(base + "gapminder.csv")
world["log_gdp"] = np.log(world["gdp_pc"])
print(len(world), world["country"].nunique())
```

**You should see** `1704 142`: 142 countries with 12 years each. `.nunique()` counts the **different** values in a column.

`np.log` takes the **logarithm**. We use it because income differences matter as multiples: going from 1,000 to 2,000 is a big step, and going from 40,000 to 41,000 is not. To read a slope on `log_gdp`, multiply it by 0.69. That gives the difference that goes with **double** the income.

## A trick that should not work

Take one year, 2007, with one row per country.

```python
in2007 = world.loc[world["year"] == 2007]
once = smf.ols("life_exp ~ log_gdp", data=in2007).fit()
print(
    round(once.params["log_gdp"], 2),
    round(once.bse["log_gdp"], 2),
)
```

**You should see** `7.2 0.44`: the slope and its standard error (`bse`).

Now paste the same 142 rows 12 times. We have learned nothing new.

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. What will happen to the slope and its standard error?</legend>
<div><label><input type="radio" name="paste"> Both stay the same</label><p><b>Not quite.</b> They should, because we have learned nothing new. But the model does not know that.</p></div>
<div><label><input type="radio" name="paste"> The slope stays, and the standard error gets much smaller</label><p class="ok"><b>Yes.</b> The model counts every copy as new evidence.</p></div>
<div><label><input type="radio" name="paste"> Both get smaller</label><p><b>Not quite.</b> The points are in the same places, so the best line is the same.</p></div></fieldset>
</div>

```python
copies = pd.concat([in2007] * 12)
pasted = smf.ols("life_exp ~ log_gdp", data=copies).fit()
print(len(copies))
print(
    round(pasted.params["log_gdp"], 2),
    round(pasted.bse["log_gdp"], 2),
)
```

`pd.concat([in2007] * 12)` puts 12 copies of the table under each other.

**You should see** `1704`, then `7.2 0.13`. The slope is the same, but the standard error is less than a third of what it was. The model believes that it has 1,704 separate pieces of evidence. It has 142.

Tell the model which rows belong together:

```python
honest = smf.ols("life_exp ~ log_gdp", data=copies).fit(
    cov_type="cluster", cov_kwds={"groups": copies["country"]})
print(
    round(honest.params["log_gdp"], 2),
    round(honest.bse["log_gdp"], 2),
)
```

**You should see** `7.2 0.33`. The copies no longer make us more certain. (It is not 0.44, because this kind of standard error also allows for uneven spread, which we come to now.)

<div data-econ-kit>
<div class="work" id="demo">
<fieldset class="choice"><legend>What does the model take as one piece of evidence?</legend>
<label><input type="radio" name="code" value="a" checked> Each row</label><label><input type="radio" name="code" value="b"> Each country</label></fieldset>
<div class="result" aria-live="polite"><div class="view a"><span class="figure">0.13</span><span>standard error, from “1,704 pieces of evidence”</span></div>
<div class="view b"><span class="figure">0.33</span><span>standard error, from 142 countries</span></div></div>
</div>
<p class="say a">The model is far too sure of itself: a standard error of <span class="live">0.13</span>, only because we pasted the same rows 12 times.</p>
<p class="say b">Now copies do not count as evidence, and the standard error is <span class="live">0.33</span>.</p>
</div>

## Three kinds of standard error

| Kind | Allows for | Use it when |
| --- | --- | --- |
| Ordinary | Nothing special: every row is separate and equally spread | Rarely the safe choice |
| Robust (`HC1`) | Points spread more in some places than in others | Each row is a separate person or firm |
| Clustered | Rows in the same group are alike, and uneven spread | Several rows come from the same person, country, school or village |

### Pattern card: choose the standard error

```text
model.fit(cov_type="HC1")
model.fit(
    cov_type="cluster",
    cov_kwds={"groups": table["group column"]},
)
```

| Blank | What you put there |
| --- | --- |
| `model` | `smf.ols("...", data=table)` |
| `table` | The same table as in the model |
| `"group column"` | The column that says which rows belong together |

## The real panel

<div data-econ-kit>
<div class="row"><aside class="side"><small>Used to Stata?</small><p><code>HC1</code> is <code>, robust</code>. Clustering is <code>, vce(cluster id)</code>, where <code>id</code> is a number for each country.</p></aside>
<p>Now use all 12 years. The rows for one country are not copies, but they are similar: Japan in 2002 looks a lot like Japan in 2007.</p></div>
</div>

```python
model = smf.ols("life_exp ~ log_gdp", data=world)

ordinary = model.fit()
robust = model.fit(cov_type="HC1")
clustered = model.fit(
    cov_type="cluster", cov_kwds={"groups": world["country"]}
)

for name, result in [
    ("ordinary", ordinary),
    ("robust", robust),
    ("clustered", clustered),
]:
    print(
        name,
        round(result.params["log_gdp"], 2),
        round(result.bse["log_gdp"], 3),
    )
```

**You should see:**

| | Slope | Standard error |
| --- | --- | --- |
| Ordinary | 8.41 | 0.149 |
| Robust | 8.41 | 0.147 |
| Clustered by country | 8.41 | 0.357 |

The slope never changes. Only our certainty does. Clustering makes the standard error more than twice as large. Robust alone did not help, because the problem here is **repeated countries**, not uneven spread.

**A sentence you can write:** *Across 142 countries from 1952 to 2007, double the GDP per person goes with a life expectancy that is about 5.8 years longer (slope 8.41 on log GDP per person; standard error 0.36, clustered by country, 142 groups).*

## How to choose the group

Ask: **which rows would be alike even after the model has done its work?**

- The same person in many years: cluster by person.
- Pupils in the same school: cluster by school.
- A policy that is set by state: cluster by state, because everyone in a state gets it together.

You need **many groups**. With only a few, clustered standard errors are often too small. There is no exact limit; many researchers become careful below about 40 or 50. If something was given to only a few groups, see [Which standard error should I use?](topic-which-standard-error.md)

## Practise

**1. Fill in the blanks.** Fit the model for 2007 only, with robust standard errors.

```text
r = smf.ols("life_exp ~ log_gdp", data=in2007).fit(cov_type=___)
print(round(r.bse[___], 3))
```

<details><summary>Solution 1</summary>

```python
r = smf.ols("life_exp ~ log_gdp", data=in2007).fit(
    cov_type="HC1"
)
print(round(r.bse["log_gdp"], 3))
```

You should see `0.334`. Each country appears once, so robust is a sensible choice.

</details>

**2. Decide.** You have test scores of 5,000 pupils in 90 schools. A new teaching method was given to whole schools. Which standard error do you use, and how many groups are there?

<details><summary>Solution 2</summary>

Cluster by school, with 90 groups. Pupils in one school share teachers and got the same method, so they are not 5,000 separate pieces of evidence.

</details>

**3. Write it yourself.** Cluster by `region` instead of `country`. How many groups are there? Would you report the result?

<details><summary>Solution 3</summary>

```python
by_region = smf.ols("life_exp ~ log_gdp", data=world).fit(
    cov_type="cluster", cov_kwds={"groups": world["region"]})
print(
    world["region"].nunique(),
    round(by_region.bse["log_gdp"], 3),
)
```

You should see `5 0.737`. The worry behind it is reasonable, since neighbours may be alike. But five groups are far too few to trust this number.

</details>

## Common problems

**The slope did not change.** That is correct. This choice only affects the standard error, the interval and the p-value.

**`ValueError` about different lengths.** The model dropped rows with missing values, but your group column still has them. Remove those rows first with `table.dropna(subset=["life_exp", "log_gdp", "country"])`, then fit.

**The interval or p-value differs slightly from Stata.** The slope and the standard error on this page are the same in Stata. For the interval, add `use_t=True` inside `.fit( )`. If the slope or the standard error differs, see [Why is my result different from Stata?](topic-stata-differences.md)

**The clustered number is smaller than the ordinary one.** This can happen, often with few groups. Do not choose the smaller one because it looks better. Choose by how the data were made.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md) · [How do I write this regression?](quick-regression.md)*

## Remember

- Many rows are not always much evidence.
- Separate rows: robust. Repeated groups: clustered.
- Report the kind, the group and the number of groups.
- Decide before you see which one gives the nicer result.
