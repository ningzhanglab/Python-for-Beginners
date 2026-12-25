# 2.7 Can someone else make my table again?

*Draft for review. Not published. The country data are real historical data.*

**Before this page:** Lessons 2.5 and 2.6.

## You will learn

- Build a regression table with code, not by copying numbers.
- Write the notes that every table needs.
- Redo a result step by step, and find out where a difference comes from.
- Redo one column of a published table, then change one thing.

## Why it matters

Numbers copied by hand go wrong, and nobody notices when the data change. If code makes the table, one run updates everything. Another person, or you in a year, can check it.

## One function, one row

**Plan in words:**

1. Write a function that takes a fitted model and gives back one row.
2. Use it for each model.
3. Put the rows in one table and save it.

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

def fit(formula):
    return smf.ols(formula, data=world).fit(
        cov_type="cluster",
        cov_kwds={"groups": world["country"]},
    )

def table_row(result, country_fe, year_fe):
    return {
        "Log GDP per person": f"{result.params['log_gdp']:.2f}",
        "Standard error": f"({result.bse['log_gdp']:.2f})",
        "Country fixed effects": country_fe,
        "Year fixed effects": year_fe,
        "Observations": int(result.nobs),
        "Countries": world["country"].nunique(),
    }
```

`f"{number:.2f}"` turns a number into text with two decimals. It keeps the zero in `9.70`, which `round` would drop.

```python
rows = [
    table_row(fit("life_exp ~ log_gdp"), "No", "No"),
    table_row(
        fit("life_exp ~ log_gdp + C(country)"), "Yes", "No"
    ),
    table_row(
        fit("life_exp ~ log_gdp + C(country) + C(year)"),
        "Yes",
        "Yes",
    ),
]
table = pd.DataFrame(rows, index=["(1)", "(2)", "(3)"]).T
print(table)
```

**You should see:**

| | (1) | (2) | (3) |
| --- | --- | --- | --- |
| Log GDP per person | 8.41 | 9.77 | 1.45 |
| Standard error | (0.36) | (0.73) | (0.71) |
| Country fixed effects | No | Yes | Yes |
| Year fixed effects | No | No | Yes |
| Observations | 1704 | 1704 | 1704 |
| Countries | 142 | 142 | 142 |

## Save it

```python
table.to_csv("table2.csv")
print(pd.read_csv("table2.csv", index_col=0).shape)
```

**You should see** `(6, 3)`. `index_col=0` says that the first column holds the row names. You can open the file in Excel or Word. For LaTeX, `table.to_latex()` gives you the code for a table; it may ask you to install the package `jinja2`. For more variables, Word and LaTeX, see [How do I put regression results in a paper table?](topic-paper-tables.md)

## Write the notes

A reader should understand the table without the text around it. Answer five questions:

| Question | Example |
| --- | --- |
| What is explained? | Life expectancy at birth, in years |
| Who is in the sample? | 142 countries, every five years from 1952 to 2007 |
| What is the main variable? | Natural logarithm of GDP per person |
| Which standard errors? | Clustered by country, in brackets |
| Where do the data come from? | Gapminder |

## Redo a result

A colleague sends you this line: *"2007, 142 countries: slope 7.20, robust standard error 0.33."* Can you get the same numbers?

**Always compare in this order:**

<div data-econ-kit>
<div class="steps"><p class="lab">Do these two results agree?</p><ol><li>Compare the number of rows. If it differs, stop: you have a different sample.</li><li>Compare the slope. If it differs, look at the variables: the logarithm, the units, the controls.</li><li>Compare the standard error. If only this differs, look at the kind of standard error.</li></ol><p class="ans">The first difference tells you where to look.</p></div>
</div>

```python
in2007 = world.loc[world["year"] == 2007]
again = smf.ols("life_exp ~ log_gdp", data=in2007).fit(
    cov_type="HC1"
)

print(int(again.nobs))
print(round(again.params["log_gdp"], 2))
print(round(again.bse["log_gdp"], 2))
```

**You should see** `142`, `7.2` and `0.33`. All three agree. Let the code remember it:

```python
assert int(again.nobs) == 142
assert abs(again.params["log_gdp"] - 7.20) < 0.005
assert abs(again.bse["log_gdp"] - 0.33) < 0.005
```

`abs( )` drops the minus sign. The last two lines allow a difference of less than 0.005, because the colleague rounded.

## Now redo a published table

The paper is Mankiw, Romer and Weil (1992), [*A Contribution to the Empirics of Economic Growth*](https://mankiw.scholars.harvard.edu/publications/contribution-empirics-economic-growth). It asks why some countries are richer than others. We redo one column of its **Table I**: 98 countries that do not depend on oil.

**What the authors compare.** Countries that invest more should be richer. Countries whose population grows faster should be poorer, because the same machines are shared by more people.

**Step 1. Read the data.** The code reads a public copy of the numbers, so you need an internet connection.

```python
address = (
    "https://vincentarelbundock.github.io/Rdatasets"
    "/csv/AER/GrowthDJ.csv"
)
growth = pd.read_csv(address)
no_oil = growth.loc[growth["oil"] == "no"].copy()
print(len(growth), len(no_oil))
```

**You should see** `121 98`. The paper also has 98 countries, so the sample agrees.

**Step 2. Build the same variables.** The file gives percentages, such as `24.1`. The paper uses shares, such as `0.241`, so divide by 100.

```python
no_oil["log_income"] = np.log(no_oil["gdp85"])
no_oil["log_invest"] = np.log(no_oil["invest"] / 100)
no_oil["log_popgrowth"] = np.log(
    no_oil["popgrowth"] / 100 + 0.05
)
```

The `0.05` comes from the paper. The authors assume it for two things together: better technology each year, and machines that wear out.

**Step 3. Run the regression.** The paper uses ordinary standard errors, so no `cov_type` here.

```python
paper = smf.ols(
    "log_income ~ log_invest + log_popgrowth", data=no_oil
).fit()
print(paper.params.round(2))
print(paper.bse.round(2))
print(round(paper.rsquared_adj, 2))
```

**Step 4. Compare,** in the same order as before:

| | Paper, Table I | You |
| --- | --- | --- |
| Countries | 98 | 98 |
| Investment | 1.42 (0.14) | 1.42 (0.14) |
| Population growth | −1.97 (0.56) | −1.99 (0.56) |
| Constant | 5.48 (1.59) | 5.43 (1.58) |
| Adjusted R² | 0.59 | 0.59 |

**Is that good enough?** Yes. The main result is the same, and the largest gap is 0.05, far smaller than its standard error of 1.59. The public file keeps only one decimal, such as `2.6` percent. We tested it: rounding of that size can move the numbers this much. It is a likely reason, not a proven one, so write it that way.

**Step 5. Change one thing.** The authors then add education: the share of working-age people in secondary school. **Guess first:** will the number for investment go up or down?

```python
no_oil["log_school"] = np.log(no_oil["school"] / 100)
more = smf.ols(
    "log_income ~ log_invest + log_popgrowth + log_school",
    data=no_oil,
).fit()
print(more.params.round(2))
print(round(more.rsquared_adj, 2))
```

**You should see** `0.70` for investment, about half of 1.42, and an adjusted R² of `0.78`. The paper's Table II reports 0.69 and 0.78. Countries that invest more also send more people to school, so the first regression gave investment some of the credit for education.

<div data-econ-kit>
<div class="work" id="demo">
<fieldset class="choice"><legend>What does the regression take into account?</legend>
<label><input type="radio" name="code" value="a" checked> Without education</label><label><input type="radio" name="code" value="b"> With education</label></fieldset>
<div class="result" aria-live="polite"><div class="view a"><span class="figure">1.42</span><span>the number for investment, 98 countries</span></div>
<div class="view b"><span class="figure">0.70</span><span>the number for investment, the same 98 countries</span></div></div>
</div>
<p class="say a">Without education, the number for investment is <span class="live">1.42</span>. It also picks up what schools do, because the same countries tend to have more of both.</p>
<p class="say b">With education, the number for investment is <span class="live">0.70</span>. Now it compares countries with similar schooling and population growth.</p>
</div>

These are comparisons between countries. They do not prove that more investment alone would make a country richer by this amount.

## Make the project easy to run again

Keep one folder:

```text
my-project/
  data/         the original files, never changed
  analysis.ipynb
  results/      everything the code makes
  README.txt    where the data come from, and how to run it
```

Then do the test that counts: **restart, run everything from the top, and compare the table.** Better still, ask a friend to do it on their computer.

## Practise

**Warm up.** Put the check of the colleague's result back together. `pd` and `smf` are already loaded, and `world` already has the column `log_gdp`.

<div data-econ-kit>
<div class="play" data-build data-tool="Python">
<div class="hd"><p class="kind">Build</p><b>Redo the robust standard error for 2007</b><p>Four lines, in the right order. One line below is a trap.</p></div>
<div class="bd"><ol class="slots needjs"></ol><p class="poolh needjs"></p><ul class="pool needjs"></ul><div class="btns needjs"><button type="button" class="btn main">Check</button><button type="button" class="btn quiet">Show the plan</button><button type="button" class="btn quiet">Start again</button></div><div class="fb" aria-live="polite"></div><pre class="nojs">in2007 = world.loc[world["year"] == 2007]
model = smf.ols("life_exp ~ log_gdp", data=in2007)
result = model.fit(cov_type="HC1")
print(round(result.bse["log_gdp"], 2))</pre><script type="application/json">{"message": "NameError: name '{name}' is not defined", "first": "What does Python need before anything else?", "done": "Right. This program prints:", "start": ["D", "B", "E", "A", "C"], "plan": ["Keep one year", "Describe the regression", "Fit it, with robust standard errors", "Show the standard error"], "prints": "0.33", "yes": "The result agrees with the colleague's 0.33.", "lines": {"A": {"code": "in2007 = world.loc[world[\"year\"] == 2007]", "makes": "in2007"}, "B": {"code": "result = model.fit(cov_type=\"HC1\")", "needs": "model", "makes": "result"}, "C": {"code": "model = smf.ols(\"life_exp ~ log_gdp\", data=in2007)", "needs": "in2007", "makes": "model"}, "D": {"code": "print(round(result.bse[\"log_gdp\"], 2))", "needs": "result"}, "E": {"code": "result = model.fit()", "needs": "model", "makes": "result", "flaw": "It prints `0.44`. The slope is the same, but this is the ordinary standard error. The colleague used a robust one."}}}</script></div>
</div>
</div>

**1. Fill in the blanks.** Show 0.7 with two decimals.

```text
print(f"{0.7:___}")
```

<details><summary>Solution 1</summary>

```python
print(f"{0.7:.2f}")
```

You should see `0.70`.

</details>

**2. Find the difference.** Another colleague reports for 2007: 142 countries, slope 7.20, standard error **0.44**. You have 0.33. What happened?

<details><summary>Solution 2</summary>

The number of rows and the slope agree, so the data and the model are the same. Only the standard error differs.

```python
ordinary = smf.ols("life_exp ~ log_gdp", data=in2007).fit()
print(round(ordinary.bse["log_gdp"], 2))
```

You should see `0.44`. The colleague used ordinary standard errors.

</details>

**3. Write it yourself.** Redo the 2007 result for 1957. Then make one table with both years: slope, robust standard error and number of countries.

<details><summary>Solution 3</summary>

```python
rows = []
for year in [1957, 2007]:
    one_year = world.loc[world["year"] == year]
    result = smf.ols("life_exp ~ log_gdp", data=one_year).fit(
        cov_type="HC1"
    )
    rows.append({
        "Year": year,
        "Slope": f"{result.params['log_gdp']:.2f}",
        "Robust standard error": f"({result.bse['log_gdp']:.2f})",
        "Countries": int(result.nobs),
    })
print(pd.DataFrame(rows))
```

You should see `8.73 (0.85)` for 1957 and `7.20 (0.33)` for 2007.

</details>

## Common problems

**The table and the text show different numbers.** One of them was copied by hand. Make both from the same result.

**It does not run on another computer.** The code contains a path such as `C:/Users/me/data.csv`. Use a path inside the project, such as `data/survey.csv`.

**Your result is close but not equal.** Follow the order: rows, slope, standard error. Then check the version of the data. Public data are sometimes revised.

**You cannot reach the published number.** That happens in real research too. Write down what you tried and how large the difference is. Do not change the sample until it fits.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md) · [How do I write this regression?](quick-regression.md)*

## Remember

- Code makes the table. People write the notes.
- Compare rows first, then slopes, then standard errors.
- A result counts when it survives a restart.

## Now use your own data

You have finished Part 2. Take one question of your own:

1. Write down **who you compare with whom**.
2. Draw a chart and guess the direction before you run a regression.
3. Name one important variable that is missing. In which direction does it push your result?
4. Say why you chose your standard errors.
5. Did you do this analysis in Stata before? Then make both results agree, or find out why they do not.

**You will have** a table that someone else can make again, and a short paragraph that does not claim too much.

**Want to go deeper?** Part 3 shows how to solve economic models with a computer. You do not need it for a course paper.
