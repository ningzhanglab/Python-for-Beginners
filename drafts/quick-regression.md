# How do I write this regression? · Regression reference

*Draft for review. Not published. The country data are real historical data.*

Find the model you need, copy the line, and change the names. New to regression? Start with [Lesson 2.3](lesson-2.3-regression.md).

**Jump to:** [Start](#start) · [Choose the model](#choose-the-model) · [Choose the standard error](#choose-the-standard-error) · [Take out one number](#take-out-one-number) · [Test and predict](#test-and-predict) · [Before you report](#before-you-report)

## Start

Run this cell first if you want to try the examples.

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
```

**The basic line**

```python
result = smf.ols("life_exp ~ log_gdp", data=world).fit()
print(round(result.params["log_gdp"], 2))
```

**Change:** the outcome before `~`, the variables after it, and the table. **You should see** `8.41`.

## Choose the model

Put the formula from this table between the quotes.

| I want | Formula | In Stata |
| --- | --- | --- |
| one variable | `y ~ x` | `regress y x` |
| control variables | `y ~ x + z` | `regress y x z` |
| groups, such as region | `y ~ x + C(region)` | `regress y x i.region` |
| to choose the comparison group | `y ~ x + C(region, Treatment(reference="Asia"))` | `regress y x ib3.region` |
| a slope that differs by group | `y ~ x * C(region)` | `regress y c.x##i.region` |
| two numbers that interact | `y ~ x * z` | `regress y c.x##c.z` |
| a curve | `y ~ x + I(x ** 2)` | `regress y c.x##c.x` |
| a logarithm | `np.log(y) ~ x` | make the variable first |
| country and year fixed effects | `y ~ x + C(country) + C(year)` | `xtreg y x i.year, fe` |

- `x * z` includes `x`, `z` **and** their product. You do not need to add them again.
- Calculations such as a square need `I( )`. Without it, `x ** 2` does not give you the square.
- When the formula itself contains double quotes, put single quotes around it, as in the example below.
- In Stata, `region` must first become numbers: `encode region, generate(r)`, then use `ib3.r`. The 3 is the code for Asia here. Check the codes with `label list`.

```python
formula = (
    "life_exp ~ log_gdp"
    ' + C(region, Treatment(reference="Asia"))'
)
by_region = smf.ols(formula, data=world).fit()
interaction = smf.ols(
    "life_exp ~ log_gdp * C(region)", data=world
).fit()
curve = smf.ols(
    "life_exp ~ log_gdp + I(log_gdp ** 2)", data=world
).fit()
```

**Only some rows**

```python
only_asia = world.loc[world["region"] == "Asia"]
asia = smf.ols("life_exp ~ log_gdp", data=only_asia).fit()
```

**With weights**

```python
weighted = smf.wls(
    "life_exp ~ log_gdp",
    data=world,
    weights=world["population"],
).fit()
```

This matches `[aweight=population]` in Stata. Say in your text why you use weights.

→ Lessons 2.3 and 2.6

## Choose the standard error

| My rows are | Write | In Stata |
| --- | --- | --- |
| separate people or firms | `.fit(cov_type="HC1")` | `, vce(robust)` |
| repeated groups, such as countries over time | `.fit(cov_type="cluster", cov_kwds={"groups": world["country"]})` | `, vce(cluster id)` |

```python
result = smf.ols("life_exp ~ log_gdp", data=world).fit(
    cov_type="cluster",
    cov_kwds={"groups": world["country"]},
    use_t=True,
)
print(round(result.bse["log_gdp"], 3))
```

**You should see** `0.357`. `use_t=True` gives the same confidence interval and p-value as `regress` in Stata. The coefficient and the standard error are the same with or without it.

The group column must have the same rows as the model. If there are missing values, remove those rows first:

```python
sample = world.dropna(subset=["life_exp", "log_gdp", "country"])
```

→ Lesson 2.5

## Take out one number

| I want | Write | In Stata |
| --- | --- | --- |
| the coefficient | `result.params["log_gdp"]` | `_b[log_gdp]` |
| the standard error | `result.bse["log_gdp"]` | `_se[log_gdp]` |
| the p-value | `result.pvalues["log_gdp"]` | in the output |
| the 95% interval | `result.conf_int().loc["log_gdp"]` | in the output |
| the number of rows used | `int(result.nobs)` | `e(N)` |
| R-squared | `result.rsquared` | `e(r2)` |
| the predicted values | `result.fittedvalues` | `predict yhat` |
| what is left over | `result.resid` | `predict e, resid` |
| everything | `print(result.summary())` | the usual output |

**Several models side by side**

```python
simple = smf.ols("life_exp ~ log_gdp", data=world).fit()
controls = smf.ols(
    "life_exp ~ log_gdp + C(region)", data=world
).fit()

table = pd.DataFrame()
for name, r in [("simple", simple), ("with region", controls)]:
    table[name] = pd.Series({
        "coefficient": r.params["log_gdp"],
        "standard error": r.bse["log_gdp"],
        "rows": r.nobs,
    })
print(table.round(2))
```

For a table that you can put in a paper, see [How do I put regression results in a paper table?](topic-paper-tables.md)

## Test and predict

**Are several coefficients zero together?**

```python
print(curve.f_test("log_gdp = 0, I(log_gdp ** 2) = 0"))
```

**Change:** the names, written exactly as in `result.params.index`. In Stata: `test`.

**Predict for a new case**

```python
new = pd.DataFrame({"log_gdp": [np.log(5000)]})
print(simple.predict(new).round(1).tolist())
```

**You should see** `[62.5]`: a predicted life expectancy at a GDP per person of 5,000. Only predict inside the range of your data.

## How to read the slope

| Outcome | Variable | A slope of b means |
| --- | --- | --- |
| y | x | One more **unit** of x goes with b more units of y |
| y | log x | **Double** the x goes with about 0.69 × b more units of y |
| log y | x | One more unit of x goes with about 100 × b **percent** more y, if b is small |
| log y | log x | One **percent** more x goes with about b percent more y |

## Before you report

- [ ] How many rows did the model use, and which were dropped?
- [ ] What is the unit of each variable?
- [ ] Which standard error, which groups, and how many groups?
- [ ] Which comparison does the coefficient describe?
- [ ] Which important variable is missing?
- [ ] Does your sentence say "goes with", and not "causes", unless your design supports it?

Different from Stata? See [Why is my result different from Stata?](topic-stata-differences.md)
