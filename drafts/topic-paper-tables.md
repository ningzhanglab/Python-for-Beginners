# How do I put regression results in a paper table?

*Draft for review. Not published. The country data are real historical data.*

**You have** several regressions, and want one table that you can put in Word, Excel or LaTeX.

## Quick answer

1. Fit all models first, and keep them in a list.
2. Let one function make the table.
3. Save it as a file from code. Never type the numbers.

New to this? [Lesson 2.7](lesson-2.7-tables-and-replication.md) builds a small table step by step. This page adds more variables and the files for your paper.

## Start: three models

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
world["log_pop"] = np.log(world["population"])

def fit(formula):
    return smf.ols(formula, data=world).fit(
        cov_type="cluster",
        cov_kwds={"groups": world["country"]},
    )

models = [
    fit("life_exp ~ log_gdp"),
    fit("life_exp ~ log_gdp + log_pop"),
    fit("life_exp ~ log_gdp + log_pop + C(country) + C(year)"),
]
```

## The fast way: a ready-made table

Good for looking at your own results.

```python
from statsmodels.iolib.summary2 import summary_col

quick = summary_col(
    models,
    model_names=["(1)", "(2)", "(3)"],
    float_format="%.2f",
    regressor_order=["log_gdp", "log_pop"],
    drop_omitted=True,
)
print(quick)
```

`drop_omitted=True` hides the variables that are not in the list, here more than 150 country and year effects. If you hide something, say so in the notes.

**You should see** three columns. The numbers for `log_gdp` are 8.41, 8.34 and 2.98, with the standard errors below them in brackets.

## The paper way: your own table

You decide the names, the order and the rows at the bottom.

```python
def paper_table(models, names, extra_rows):
    columns = {}
    for number, result in enumerate(models, start=1):
        column = {}
        for variable, label in names.items():
            if variable in result.params.index:
                column[label] = f"{result.params[variable]:.2f}"
                error = result.bse[variable]
                column[label + " (SE)"] = f"({error:.2f})"
            else:
                column[label] = ""
                column[label + " (SE)"] = ""
        for label, values in extra_rows.items():
            column[label] = values[number - 1]
        column["Observations"] = f"{int(result.nobs):,}"
        column["R-squared"] = f"{result.rsquared:.2f}"
        columns[f"({number})"] = column
    return pd.DataFrame(columns)

table = paper_table(
    models,
    names={
        "log_gdp": "Log GDP per person",
        "log_pop": "Log population",
    },
    extra_rows={
        "Country fixed effects": ["No", "No", "Yes"],
        "Year fixed effects": ["No", "No", "Yes"],
    },
)
print(table)
```

**Change:** the list of models, the names, and the extra rows. Each extra row needs one word for every model. You do not need to change the function.

`enumerate` counts the models: 1, 2, 3. In `:,` the comma writes 1704 as `1,704`.

**You should see:**

| | (1) | (2) | (3) |
| --- | --- | --- | --- |
| Log GDP per person | 8.41 | 8.34 | 2.98 |
| Log GDP per person (SE) | (0.36) | (0.34) | (0.80) |
| Log population | | 1.28 | 8.32 |
| Log population (SE) | | (0.32) | (1.10) |
| Country fixed effects | No | No | Yes |
| Year fixed effects | No | No | Yes |
| Observations | 1,704 | 1,704 | 1,704 |
| R-squared | 0.65 | 0.68 | 0.95 |

**Compare it once with the models**, so that you know the function is right:

```python
in_model = f"{models[2].params['log_gdp']:.2f}"
assert table.loc["Log GDP per person", "(3)"] == in_model
```

## Save it for your program

<div data-econ-kit>
<div class="tabs"><p class="lab">Where do you write your paper?</p><fieldset><legend class="sr">Where do you write your paper?</legend><label><input type="radio" name="prog" value="a" checked>Word</label><label><input type="radio" name="prog" value="b">Excel</label><label><input type="radio" name="prog" value="c">LaTeX</label></fieldset>
<div class="pa"><div class="code"><div class="codebar"><span>Python</span><button data-copy="p-word">Copy code</button></div><pre id="p-word">table.to_html("table1.html")</pre></div><p>Open the file in a browser, then copy the table into Word. After a new run you must copy it again, so do this last.</p></div>
<div class="pb"><div class="code"><div class="codebar"><span>Python</span><button data-copy="p-excel">Copy code</button></div><pre id="p-excel">table.to_excel("table1.xlsx")</pre></div><p>Needs the package <code>openpyxl</code>.</p></div>
<div class="pc"><div class="code"><div class="codebar"><span>Python</span><button data-copy="p-latex">Copy code</button></div><pre id="p-latex">table.to_latex("table1.tex", escape=True)</pre></div><p>Write <code>\input{table1.tex}</code> in your paper, and <code>\usepackage{booktabs}</code> at the top. Needs the package <code>jinja2</code>. The paper then shows the new numbers after every run.</p></div></div>
</div>

- If a package is missing, the message names it. See [Installation](topic-installation-errors.md).
- In LaTeX, `escape=True` protects signs such as `&`, `%` and `_`, which have a special meaning in LaTeX.

## Should I use stars?

Stars mark small p-values. Some journals want them and some do not allow them. Look at the rules of your journal or department.

- Always show the standard errors, with or without stars.
- If you use stars, explain them in the notes. There is more than one custom: in one paper `*` means 10 percent, in another 5 percent.
- No star does **not** mean "no effect". Look at how wide the interval is.

`summary_col` adds them with `stars=True`: `*` for 10, `**` for 5 and `***` for 1 percent.

## How many decimals?

Two or three are enough for most tables. If a coefficient shows as `0.00`, do not add more and more decimals. Change the **unit**: for example income in thousands of dollars instead of dollars.

## Notes under the table

Fill in this text:

> *Notes:* The outcome is **[variable and unit]**. The sample is **[who, where, when]**. Standard errors, in brackets, are clustered by **[group]** (**[number]** groups). **[What is not shown.]** Source: **[data]**.

For the table above:

> *Notes:* The outcome is life expectancy at birth, in years. The sample is 142 countries, every five years from 1952 to 2007. Standard errors, in brackets, are clustered by country (142 groups). Country and year effects are not shown. Source: Gapminder.

## Before you hand it in

- [ ] Do all columns use the same rows? If not, why?
- [ ] Can a reader understand it without the text?
- [ ] Are the names words, and not `log_gdp`?
- [ ] Do the numbers in your text agree with the table?
- [ ] Did you restart, run everything and save the table again?

**More:** [How do I write this regression?](quick-regression.md) · [Which standard error should I use?](topic-which-standard-error.md)
