# Why is my result different from Stata?

*Draft for review. Not published. Every number on this page was checked with Python (statsmodels 0.15) and StataNow 19.5.*

**You have** the same data and the same model in both programs, and the numbers differ.

## Quick answer

The same model on the same rows gives the **same coefficient**. So compare in this order, and stop at the first difference:

| What differs | Most likely reason | Go to |
| --- | --- | --- |
| Number of rows | Missing values or merging | [Different rows](#different-rows) |
| Coefficient | Another sample, comparison group or variable | [Different coefficient](#different-coefficient) |
| Only the standard error | Another kind, or fixed effects counted differently | [Different standard error](#different-standard-error) |
| Only the interval or p-value | Two different distributions | [Different interval or p-value](#different-interval-or-p-value) |

## What should agree

This is the model from [Lesson 2.5](lesson-2.5-standard-errors.md): life expectancy on the logarithm of GDP per person, 1,704 rows and 142 countries.

| | Coefficient | Standard error | Python | Stata |
| --- | --- | --- | --- | --- |
| Ordinary | 8.405 | 0.149 | `.fit()` | `regress y x` |
| Robust | 8.405 | 0.147 | `.fit(cov_type="HC1")` | `regress y x, vce(robust)` |
| Clustered | 8.405 | 0.357 | `.fit(cov_type="cluster", ...)` | `regress y x, vce(cluster id)` |

Both programs give the same numbers in all three rows.

## Different rows

**Missing values in a condition.** This is the most dangerous difference. Stata treats a missing number as **larger than every number**. Python does not.

In the [wage survey](https://econ101.net/course-files/education-wages.csv), after `-99` has been turned into a missing value:

| | Condition | People |
| --- | --- | --- |
| Python | `survey["wage"] > 25` | 96 |
| Stata | `count if wage > 25` | **248** |
| Stata, correct | `count if wage > 25 & !missing(wage)` | 96 |

<div data-econ-kit>
<div class="warn"><b>Check your old Stata code</b><p>The 152 extra people have no wage at all. If your code has a condition such as <code>if wage &gt; 25</code> and the column has missing values, the old result is wrong and Python is right.</p></div>
</div>

**Merging.** `merge 1:1` in Stata keeps the rows that match **and** those found in only one table. In pandas, `how="left"` keeps the rows of the first table only. To get the same as Stata, use `how="outer", indicator=True`:

```python
import pandas as pd

income = pd.DataFrame(
    {"country": ["Japan", "Kenya"], "income": [31, 1]}
)
region = pd.DataFrame(
    {
        "country": ["Japan", "Peru"],
        "region": ["Asia", "Americas"],
    }
)
both = income.merge(
    region, on="country", how="outer", indicator=True
)
print(both["_merge"].value_counts())
```

**You should see** one row of each kind. `both` corresponds to 3 in Stata, `left_only` to 1 and `right_only` to 2.

## Different coefficient

**The comparison group is different.** With groups, every coefficient is a difference from the group that is left out. Both programs leave out the first one, but "first" can mean different things: Python sorts words by the alphabet, and Stata uses the number codes behind the labels.

Same survey, same people, mean wage by education:

| Left out | Constant | University |
| --- | --- | --- |
| College | 19.32 | 3.58 |
| Secondary | 15.49 | 7.40 |

Both are right: 19.32 + 3.58 and 15.49 + 7.40 are the same wage, apart from rounding. Set the group yourself, with `C(education, Treatment(reference="secondary"))` in Python or `ib3.education` in Stata, where 3 is the code for secondary.

**Decimal numbers were shortened.** In Stata, `generate` stores numbers with about 7 digits unless you write `generate double`. Then `if x == 0.1` can find nothing, and a coefficient can differ far behind the decimal point. Use `double` for calculations.

**A variable was made differently.** Check the logarithm, the units and the order of cleaning. Compare the count, mean, smallest and largest value of **each** variable in both programs.

## Different standard error

**Fixed effects.** The coefficient is the same, but programs do not count the fixed effects in the same way. With standard errors clustered by country:

| | Country effects | Country and year effects |
| --- | --- | --- |
| Coefficient, all of them | 9.769 | 1.450 |
| Python: `smf.ols` with `C(country)` | 0.733 | 0.710 |
| Stata: `areg, absorb()` or `regress` with `i.country` | 0.733 | 0.710 |
| Stata: `xtreg, fe` | **0.702** | **0.679** |

`areg` and `smf.ols` count all 142 country effects as estimated numbers. `xtreg` does not, because each country lies completely inside one cluster. Both are used in published work, and for this case the `xtreg` way is [often recommended](https://kellogg.northwestern.edu/faculty/matsa/htm/fe.htm). **Say which one you used.**

To turn the Python number into the `xtreg` number:

```python
import numpy as np
import statsmodels.formula.api as smf

base = (
    "https://raw.githubusercontent.com/ningzhanglab/"
    "Python-for-Beginners/main/data/"
)
world = pd.read_csv(base + "gapminder.csv")
world["log_gdp"] = np.log(world["gdp_pc"])

model = smf.ols("life_exp ~ log_gdp + C(country)", data=world)
result = model.fit(
    cov_type="cluster", cov_kwds={"groups": world["country"]})

rows = result.nobs
all_numbers = len(result.params)
countries = world["country"].nunique()
without_countries = all_numbers - (countries - 1)
ratio = (rows - all_numbers) / (rows - without_countries)
xtreg_se = result.bse["log_gdp"] * np.sqrt(ratio)
print(round(result.bse["log_gdp"], 3), round(xtreg_se, 3))
```

**You should see** `0.733 0.702`. This works when every fixed-effect group lies inside one cluster, as here.

`reghdfe`, which you install yourself, is described as treating such effects like `xtreg` does. We did not test it for this page.

**The kind is not the same.** `, robust` in Stata is `HC1` in Python, not `HC0` or `HC3`.

**`std` in NumPy.** For a standard deviation, pandas and Stata divide by n − 1, but `np.std` divides by n. For the wages 18, 30 and 24 you get 6.0 or 4.9. Use `table["wage"].std()`.

## Different interval or p-value

For robust and clustered standard errors, statsmodels uses the normal distribution unless you ask for something else. Stata's `regress` uses the t distribution. Add `use_t=True`:

| Clustered model | 95% interval |
| --- | --- |
| Python | 7.706 to 9.104 |
| Python with `use_t=True` | 7.700 to 9.110 |
| Stata | 7.700 to 9.110 |

With 142 groups this hardly matters. With 15 groups it can.

## Check it yourself

1. Save the exact rows that the model uses from one program as a CSV file, and read that file in the other. This removes every difference in cleaning.
2. Fit the simplest model, without controls or groups. Do the coefficients agree?
3. Add one thing at a time until they differ. The last thing you added is the reason.

The file [compare-with-stata.do](compare-with-stata.do) runs the Stata side of this page.

**When can you stop?** When the rows are equal, the coefficients agree to at least four digits, and you can name the reason for any difference in the standard error.
