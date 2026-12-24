# 2.6 How do I compare a country only with itself?

*Draft for review. Not published. The first table is made up. The country data are real historical data.*

**Before this page:** you can use clustered standard errors (Lesson 2.5).

## You will learn

- Remove the lasting differences between countries.
- Remove changes that all countries share in a year.
- Say which comparison is left, and what can still go wrong.

## Why it matters

Rich and poor countries differ in many ways that do not change quickly, such as geography. A simple regression mixes those differences with the effect of income. **Fixed effects** compare each country with itself.

## Two countries you can do by hand

```python
import pandas as pd
import statsmodels.formula.api as smf

small = pd.DataFrame({
    "country": ["A", "A", "A", "B", "B", "B"],
    "income": [2, 3, 4, 8, 9, 10],
    "life": [50, 51, 52, 70, 71, 72],
})
```

**Guess first.** Inside each country, one more unit of income goes with how many more years of life?

It is 1 year in both. Now fit one line through all six points:

```python
simple = smf.ols("life ~ income", data=small).fit()
print(round(simple.params["income"], 2))
```

**You should see** `3.17`. That is not true inside either country. The line also uses the large gap **between** A and B.

## Take out each country's own average

```python
groups = small.groupby("country")
mean_income = groups["income"].transform("mean")
mean_life = groups["life"].transform("mean")

small["income_within"] = small["income"] - mean_income
small["life_within"] = small["life"] - mean_life
print(small)
```

**What changed:**

| country | income | country mean | income_within |
| --- | --- | --- | --- |
| A | 2, 3, 4 | 3 | -1, 0, 1 |
| B | 8, 9, 10 | 9 | -1, 0, 1 |

`.transform("mean")` calculates the mean of each group and writes it next to **every row** of that group. Now A and B look the same: only the changes inside each country are left.

```python
within = smf.ols(
    "life_within ~ income_within", data=small
).fit()
print(round(within.params["income_within"], 2))
```

**You should see** `1.0`, the right answer inside each country.

## Let the formula do it

```python
effects = smf.ols(
    "life ~ income + C(country)", data=small
).fit()
print(round(effects.params["income"], 2))
```

<div data-econ-kit>
<div class="row"><aside class="side"><small>Used to Stata?</small><p>The slope is the same as in <code>xtreg, fe</code> or <code>reghdfe</code> with the same fixed effects.</p></aside>
<p>You should see <code>1.0</code> again. <code>C(country)</code> gives each country its own starting level. This is called <b>country fixed effects</b>.</p></div>
</div>

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="The regression you already know.">life ~ income</button><button class="token" data-explain="One starting level for each country. Removes what never changes there.">+ C(country)</button><button class="token" data-explain="One level for each year. Removes what changes for all countries together.">+ C(year)</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

### Pattern card: fixed effects

```text
"outcome ~ x + C(unit) + C(time)"
```

| Blank | What it removes |
| --- | --- |
| `C(unit)` | Everything about a country, person or firm that does **not change** over time |
| `C(time)` | Everything that changes for **all** units in the same year |

<div data-econ-kit>
<fieldset class="quiz"><legend>You add country effects, but no year effects. Which of these is removed?</legend>
<div><label><input type="radio" name="fe"> A new vaccine that reaches all countries in the same year</label><p><b>Not quite.</b> This changes over time, so country effects do not catch it. Year effects do.</p></div>
<div><label><input type="radio" name="fe"> The climate of each country, if it stays the same</label><p class="ok"><b>Yes.</b> It never changes inside a country, so comparing the country with itself removes it.</p></div>
<div><label><input type="radio" name="fe"> A war in one country in the 1990s</label><p><b>Not quite.</b> It hits one country in some years only. Neither country nor year effects remove it.</p></div></fieldset>
</div>

## The real panel

```python
import numpy as np

base = (
    "https://raw.githubusercontent.com/ningzhanglab/"
    "Python-for-Beginners/main/data/"
)
world = pd.read_csv(base + "gapminder.csv")
world["log_gdp"] = np.log(world["gdp_pc"])
assert not world.duplicated(["country", "year"]).any()
```

`.duplicated([ ])` finds rows that repeat, and `not ... .any()` means "there are none". The check says: no country appears twice in the same year.

**Guess first.** Incomes and life expectancy both rose in most countries. What will happen to the slope when we add country effects? And when we also add year effects?

```python
formulas = {
    "no fixed effects": "life_exp ~ log_gdp",
    "country": "life_exp ~ log_gdp + C(country)",
    "country and year":
        "life_exp ~ log_gdp + C(country) + C(year)",
}

for name, formula in formulas.items():
    result = smf.ols(formula, data=world).fit(
        cov_type="cluster",
        cov_kwds={"groups": world["country"]},
    )
    print(
        name,
        round(result.params["log_gdp"], 2),
        round(result.bse["log_gdp"], 2),
    )
```

`formulas.items()` hands the loop one pair at a time: the name and the formula.

**You should see:**

| Fixed effects | Slope | Standard error | Double the income goes with |
| --- | --- | --- | --- |
| None | 8.41 | 0.36 | 5.8 more years |
| Country | 9.77 | 0.73 | 6.8 more years |
| Country and year | 1.45 | 0.71 | 1.0 more year |

## Why does it change so much?

Each row answers a **different question**:

1. **None:** do richer countries live longer than poorer ones, over all years together?
2. **Country:** when a country is richer than its own average, do people there live longer than its own average? This includes everything that improved over 55 years, such as vaccines.
3. **Country and year:** when a country grows faster than the others, does its life expectancy also rise faster than in the others?

On average, life expectancy rose from 49 to 67 years between 1952 and 2007. Much of that happened in both fast and slow growing countries. Year effects remove the shared part, and little is left for income.

**A sentence you can write:** *With country and year fixed effects, double the GDP per person goes with about one more year of life expectancy (slope 1.45, standard error 0.71, clustered by country; 142 countries, 1952 to 2007).*

**Still not a cause.** Fixed effects do not remove things that change differently in each country, such as a war or a new health system. Longer lives may also raise income.

## Practise

**1. Fill in the blanks.** Fit the model with **year** effects only.

```text
only_year = smf.ols(
    "life_exp ~ log_gdp + ___", data=world
).fit()
print(round(only_year.params["log_gdp"], 2))
```

<details><summary>Solution 1</summary>

```python
only_year = smf.ols(
    "life_exp ~ log_gdp + C(year)", data=world
).fit()
print(round(only_year.params["log_gdp"], 2))
```

You should see `7.77`. This compares countries with each other in the same year.

</details>

**2. Change it.** Do the subtraction by hand for the real panel, with country means only. Do you get 9.77?

<details><summary>Solution 2</summary>

```python
for column in ["life_exp", "log_gdp"]:
    average = world.groupby("country")[column].transform("mean")
    world[column + "_within"] = world[column] - average

by_hand = smf.ols(
    "life_exp_within ~ log_gdp_within", data=world
).fit()
print(round(by_hand.params["log_gdp_within"], 2))
```

You should see `9.77`. The slope is right, but do not use the standard error of this shortcut. It does not know that you already used the data to calculate 142 means.

</details>

**3. Write it yourself.** Fit the model with both effects for Africa only. Report the slope, the clustered standard error and the number of countries. What can you say?

<details><summary>Solution 3</summary>

```python
africa = world.loc[world["region"] == "Africa"]
model = smf.ols(
    "life_exp ~ log_gdp + C(country) + C(year)", data=africa
)
result = model.fit(
    cov_type="cluster", cov_kwds={"groups": africa["country"]}
)
print(
    round(result.params["log_gdp"], 2),
    round(result.bse["log_gdp"], 2),
    africa["country"].nunique(),
)
```

You should see `1.67 1.34 52`. The slope is similar, but the standard error is almost as large. These data do not let you say much about Africa alone.

</details>

## Common problems

**A variable disappears, or gets a strange number.** Something that never changes inside a country, such as its region, cannot be separated from the country effect. Stata drops it. `smf.ols` may keep it and print meaningless numbers, sometimes with a warning such as `SingularMatrixWarning`, sometimes without any. Check it yourself: `world.groupby("country")["region"].nunique().max()` gives `1`, so region never changes. More: [Why did my variable disappear?](topic-variable-disappears.md)

**The summary is hundreds of lines long.** Every country has its own coefficient. Print only what you need: `result.params["log_gdp"]`.

**The slope changed a lot, so something is broken.** Usually not. You are asking a different question. Say which one.

**The standard error differs from Stata.** Programs count the fixed effects differently when they correct for sample size. The slope should agree. For the country effects above, `areg` gives 0.73, as here, and `xtreg, fe` gives 0.70. See [Why is my result different from Stata?](topic-stata-differences.md)

**It is slow with thousands of people.** `C(person)` makes one column for each person. Use a tool made for this, such as `PanelOLS` in the package `linearmodels`.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md) · [How do I write this regression?](quick-regression.md)*

## Remember

- Country effects: compare each country with itself.
- Year effects: remove what all countries share.
- Always say which comparison is left.
- Fixed effects remove some missing variables, not all.
