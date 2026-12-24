# Python on one sheet · Cheat sheet

*Draft for review. Not published. The survey is made up; the country data are real historical data.*

**To print:** [download the PDF](python-cheat-sheet.pdf). It is one sheet, front and back. There, the parts you may change are blue.

**What you may change:** names you made up (`survey`), names and text from the data (`"wage"`, `"college"`) and numbers (`20`). Keep everything else. Text after `#` is a note. To see a result, put the line inside `print( )`.

## Side 1. The basics

```python
import pandas as pd
import matplotlib.pyplot as plt
survey = pd.read_csv("education-wages.csv")   # same folder

# LOOK
survey.head()                              # first rows
survey.shape                               # rows and columns
survey.columns                             # exact column names
survey["hourly_wage"].min()                # smallest value

# CHOOSE      > more than    >= at least    == equal
#             < less than    <= at most     != not equal
survey["age"]                              # one column
survey[["age", "education"]]               # several columns
survey.loc[survey["age"] > 30]             # some rows
workers = survey.loc[survey["employed"] == 1].copy()

# CLEAN       new column = old column, changed
workers["wage"] = workers["hourly_wage"].mask(
    workers["hourly_wage"] == -99          # code for "missing"
)
workers["level"] = workers["education"].str.strip().str.lower()
workers["weekly"] = workers["wage"] * workers["hours_per_week"]
workers.loc[workers["level"] == "college"] # text needs quotes

# COUNT AND COMPARE
workers["wage"].isna().sum()               # how many missing
workers["wage"].mean()                     # or median, max
workers["level"].value_counts()            # how many of each
workers.groupby("level")["wage"].agg(["count", "mean"])

# DRAW        dots: ax.scatter(x, y)       line: ax.plot(x, y)
means = workers.groupby("level")["wage"].mean()
fig, ax = plt.subplots()
ax.bar(means.index, means)
ax.set_ylabel("Mean wage (dollars per hour)")
plt.show()
```

**If it stops, read the last line.** `NameError`: spelling, quotes, or a cell you did not run. `KeyError`: column name. `SyntaxError`: brackets, quotes, colons. `TypeError`: text mixed with numbers. `FileNotFoundError`: file name or folder.

## Side 2. Research

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

base = (
    "https://raw.githubusercontent.com/ningzhanglab/"
    "Python-for-Beginners/main/data/"
)
world = pd.read_csv(base + "gapminder.csv")
lookup = pd.read_csv(base + "country_regions.csv")
world["log_gdp"] = np.log(world["gdp_pc"])

# JOIN        the two numbers must be equal
joined = world.drop(columns="region").merge(
    lookup, on="country", how="left", validate="many_to_one"
)
print(len(world), len(joined))

# FORMULA     outcome ~ variables
simple = "life_exp ~ log_gdp"
control = "life_exp ~ log_gdp + year"
fixed = "life_exp ~ log_gdp + C(country) + C(year)"

# FIT         separate people or firms: robust errors
in2007 = world.loc[world["year"] == 2007]
robust = smf.ols(simple, data=in2007).fit(cov_type="HC1")

#             the same country in many rows: clustered errors
result = smf.ols(fixed, data=world).fit(
    cov_type="cluster", cov_kwds={"groups": world["country"]}
)

# TAKE OUT
result.params["log_gdp"]                   # slope
result.bse["log_gdp"]                      # standard error
result.conf_int().loc["log_gdp"]           # 95 percent interval
result.nobs                                # rows used

# SAVE
table = pd.DataFrame({
    "slope": result.params, "se": result.bse
}).loc[["log_gdp"]]
table.round(2).to_csv("results.csv")
```

**Missing values?** Before a clustered regression, remove those rows: `world.dropna(subset=["life_exp", "log_gdp"])`.

**Before you report:** the number of rows is right, the units are clear, you name the kind of standard error, and "goes with" does not become "causes".

More: [How do I write it?](quick-patterns.md) · [Regression](quick-regression.md) · [Solving models](quick-algorithms.md) · [Error messages](common-problems.md)
