# How do I read my own data?

*Draft for review. Not published. All people and numbers are made up.*

**You have** a file of your own. It does not open, or it opens and looks wrong.

## Quick answer

1. **Keep the original.** Work on a copy, and never save over the original file.
2. **Open it with the line that fits the file** (table below).
3. **Look before you calculate:** rows, columns, types, smallest and largest values.
4. **Clean in code, not by hand in Excel.** Then you can repeat it and show what you did.

<div data-econ-kit>
<div class="warn"><b>Before you upload a file</b><p>Are the data private or restricted? Check the rules first. Do not upload them to Colab, an AI assistant or any other online service unless you are allowed to.</p></div>
</div>

## Which line opens my file?

| File | Write |
| --- | --- |
| `.csv` | `pd.read_csv("file.csv")` |
| `.xlsx` | `pd.read_excel("file.xlsx", sheet_name="Sheet1")` |
| `.dta` from Stata | `pd.read_stata("file.dta")` |
| `.txt` with tabs | `pd.read_csv("file.txt", sep="\t")` |

For Excel, see the names of all sheets with `pd.ExcelFile("file.xlsx").sheet_names`.

For Stata, columns with labels arrive as words, such as `yes`. To get the numbers behind them, add `convert_categoricals=False`.

## It does not open, or looks wrong

| You see | Why | Add this |
| --- | --- | --- |
| `UnicodeDecodeError` | Another set of characters, common in older files with Chinese text | `encoding="gb18030"` |
| Strange signs instead of letters | The set of characters is wrong, but gave no error | Try `encoding="utf-8"` or `"gb18030"` |
| Everything in one column | The file uses `;` | `sep=";"` |
| The column names are in row 3 | There is a title above the table | `skiprows=2` |
| `1,200` is treated as text | The comma is read as a letter | `thousands=","` |
| Decimals such as `3,5` | The comma is the decimal sign | `decimal=","` |
| `00123` became `123` | An ID was read as a number | `dtype={"id": str}` |
| The file is very large | All columns are read | `usecols=["id", "wage"]` |
| A column called `Unnamed: 0` | Someone saved the row labels | `index_col=0` |

You can use several together, separated by commas.

## A messy example, step by step

This cell writes a small messy file. The number it shows is only the number of characters.

```python
from pathlib import Path
import pandas as pd

Path("messy.csv").write_text(
    "Survey of workers\n"
    "Collected in 2024\n"
    "id;Sector ;income;start\n"
    "001;Public;1,200;2020-03-01\n"
    "002;private;900;2021-07-15\n"
    "003; Private;unknown;2019-01-10\n"
    "003; Private;unknown;2019-01-10\n"
    "004;public;-9;2022-02-30\n",
    encoding="utf-8",
)
```

**Step 1. Open it.** There are two title lines, a `;` between the columns, and IDs that start with zero.

```python
raw = pd.read_csv(
    "messy.csv", sep=";", skiprows=2, dtype={"id": str}
)
print(raw.shape)
print(raw.columns.tolist())
```

**You should see** `(5, 4)` and `['id', 'Sector ', 'income', 'start']`. There is a space after `Sector`, which would give you a `KeyError` later.

**Step 2. Make the column names simple.**

```python
data = raw.copy()
data.columns = data.columns.str.strip().str.lower()
```

**Step 3. Find rows that appear twice.**

```python
print(data.duplicated().sum())
data = data.drop_duplicates()
print(len(data))
```

**You should see** `1`, then `4`. Two rows for one person are not always a mistake: they may be two years or two jobs. Ask **what is one row?** before you delete anything.

**Step 4. Clean the text.**

```python
data["sector"] = data["sector"].str.strip().str.lower()
print(data["sector"].value_counts())
```

**You should see** two sectors with two people each.

**Step 5. Turn text into numbers, and count what was lost.**

```python
data["income_clean"] = pd.to_numeric(
    data["income"].str.replace(",", ""), errors="coerce"
)
print(data.loc[data["income_clean"].isna(), "income"].tolist())
```

**You should see** `['unknown']`. `errors="coerce"` turns everything that is not a number into a missing value, **without a message**. So always print what was lost. Here it is fine. If you see `12OO`, with letters instead of zeros, correct it.

**Step 6. Deal with the codes.** The codebook says that `-9` means "not reported".

```python
data["income_clean"] = data["income_clean"].mask(
    data["income_clean"] == -9
)
print(data["income_clean"].count(), data["income_clean"].mean())
```

**You should see** `2 1050.0`: two people reported an income.

**Step 7. Read the dates.**

```python
data["start_date"] = pd.to_datetime(
    data["start"], format="%Y-%m-%d", errors="coerce"
)
print(data.loc[data["start_date"].isna(), "start"].tolist())
```

**You should see** `['2022-02-30']`, a day that does not exist. In `format`, `%Y` is the year, `%m` the month and `%d` the day. Always write it yourself: `03/04/2024` can be March or April.

**Step 8. Save a clean copy under a new name.**

```python
data.to_csv("messy-clean.csv", index=False)
```

## Five questions before the first calculation

- [ ] **What is one row?** One person, one country, one country in one year?
- [ ] **Which columns identify a row, and are they unique?** `data.duplicated(["id"]).sum()` should be 0.
- [ ] **How are missing values written?** Look for blanks, `-9`, `99`, `.`, `n/a` and `unknown`.
- [ ] **What are the units?** Per hour or per month, in dollars or in thousands, in prices of which year?
- [ ] **Are the values possible?** Look at the smallest and largest value of every column.

You find the answers in the **codebook**. If there is none, ask the person who made the data. Do not guess what a code means.

## Then make your first result

One question, one small table, one chart and one sentence. [Can you work with a table you have not seen?](basic-skills-check.md#now-use-your-own-data) shows what to write down.

**More:** [Lesson 1.3](lesson-1.3-read-a-table.md) · [Lesson 1.4](lesson-1.4-missing-values.md) · [What does this message mean?](common-problems.md)
