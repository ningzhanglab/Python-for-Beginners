# Why did my variable disappear when I added fixed effects?

*Draft for review. Not published. The country data are real historical data.*

**You have** a regression with fixed effects. One variable is missing from the output, says `omitted`, or has a very strange number.

## Quick answer

The variable **never changes inside a group**. Fixed effects compare each group only with itself, so nothing is left to compare.

This is not an error in your code. The question "what is the effect of region, comparing each country only with itself?" has no answer, because no country changes its region.

## What each program shows

| Program | What you see |
| --- | --- |
| Stata | A note that the variable was `omitted because of collinearity` |
| `PanelOLS` in Python | An `AbsorbingEffectError` |
| `smf.ols` in Python | **A number that means nothing**, sometimes with a warning |

The last one is dangerous, so check it yourself.

## Check it in one line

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

groups = world.groupby("country")
print(groups[["region", "log_gdp"]].nunique().max())
```

**You should see** `1` for `region` and `12` for `log_gdp`. This is the largest number of different values that any country has.

- `1`: the variable never changes inside a country. It cannot be used together with country fixed effects.
- More than 1: it changes in at least one country.

**Change:** `"country"` to your group, and the list to your variables.

**Check the whole model:**

```python
model = smf.ols(
    "life_exp ~ log_gdp + C(region) + C(country)", data=world
)
print(model.exog.shape[1], np.linalg.matrix_rank(model.exog))
```

**You should see** `147 143`. The model has 147 numbers to estimate, but the data can only tell 143 apart. When the two numbers are equal, this problem does not exist.

## What you can do

**1. Leave it out.** If the variable is only a control, you lose nothing. The fixed effects already contain it, together with everything else that stays the same.

**2. Ask whether the slope differs.** You cannot estimate the effect of region itself, but you can ask whether income matters more in some regions:

```python
formula = "life_exp ~ log_gdp:C(region) + C(country) + C(year)"
slopes = smf.ols(formula, data=world).fit(
    cov_type="cluster", cov_kwds={"groups": world["country"]})
print(slopes.params.filter(like="log_gdp").round(2))
```

The sign `:` makes only the product, so you get one slope for each region.

**You should see** five slopes, from `-5.56` for Oceania to `3.62` for Asia. Stata gives the same five numbers. Oceania has only two countries, so do not read much into its number.

**3. Leave out the fixed effects.** Then you can estimate it, but you compare different countries with each other again, with all their other differences. Say so.

**4. Change the question.** If the variable is what your study is about, you need data in which it changes, or another research design.

Do **not** remove fixed effects only to get the variable back into the table.

## If it changes only a little

A variable that changes in just a few groups stays in the model, but only those groups tell you anything about it. The standard error is then often large. Count them:

```python
changes = world.groupby("country")["log_gdp"].nunique() > 1
print(changes.sum(), "of", len(changes))
```

**You should see** `142 of 142`. If your own number is 3 of 142, say so in the paper.

## Other reasons for the same message

| Situation | Why | Do this |
| --- | --- | --- |
| Year effects **and** a variable that is the same for all in a year, such as the world oil price | The year effects contain it | Leave it out, or let its slope differ by group |
| One yes/no column for **every** group, plus the constant | Together the columns always add up to 1 | Leave one group out, or use `C( )`, which does it for you |
| The same thing in two units, such as age in years and in months | One is an exact multiple of the other | Keep one |
| Age, birth year and survey year together | Age = survey year − birth year | Keep two |
| A column with only one value in your sample | There is nothing to compare | Check with `sample["x"].nunique()` |

**More:** [Lesson 2.6](lesson-2.6-fixed-effects.md) · [What does this message mean?](common-problems.md)
