# How do I write it? · Pattern reference

*Draft for review. Not published. All people and numbers are made up.*

Find what you want to do, copy the line, and change only the parts listed under **Change**. Everything else stays as it is. For a short version to print, see the [cheat sheet](quick-cheat-sheet.md).

**Three rules for quotes:**

| What it is | Quotes? | Example |
| --- | --- | --- |
| A name you made up | No | `people` |
| A column name, or text in the data | Yes | `"wage"`, `"yes"` |
| A number | No | `20` |

**Jump to:** [Start](#start) · [Look at a table](#look-at-a-table) · [Choose columns and rows](#choose-columns-and-rows) · [Make and clean columns](#make-and-clean-columns) · [Count and compare](#count-and-compare) · [Draw](#draw) · [Repeat and decide](#repeat-and-decide) · [Check](#check) · [Combine tables](#combine-tables) · [Save](#save)

## Start

Every example on this page uses this small table. Run this cell first if you want to try them.

```python
import pandas as pd
import matplotlib.pyplot as plt

people = pd.DataFrame({
    "name": ["A", "B", "C", "D"],
    "city": ["yes", "no", "yes", "no"],
    "age": [25, 41, 38, 52],
    "hours": [40, 40, 20, 35],
    "wage": [18, -99, 24, 30],
})
```

**Read a file instead**

```text
people = pd.read_csv("my-file.csv")
```

**Change:** the table name `people` and the file name. The file must be in the same folder as your notebook. For Excel, use `pd.read_excel("my-file.xlsx")`. → Lesson 1.3

## Look at a table

| I want to see | Write |
| --- | --- |
| the first rows | `people.head()` |
| how many rows and columns | `people.shape` |
| how many rows | `len(people)` |
| the column names | `people.columns` |
| which columns are numbers or text | `people.dtypes` |
| the different values in a column | `people["city"].unique()` |
| the smallest and largest value | `people["wage"].min()`, `people["wage"].max()` |

**Change:** `people` and the column name. Put the line inside `print( )` if you want to see more than one result from a cell. → Lesson 1.3

## Choose columns and rows

**One column**

```python
people["wage"]
```

**Several columns** (two pairs of brackets)

```python
people[["name", "wage"]]
```

**Rows that meet one condition**

```python
people.loc[people["age"] > 30]
```

**Change:** the table (both times), the column, the comparison and the value.

| Comparison | Means |
| --- | --- |
| `>` `<` | more than, less than |
| `>=` `<=` | at least, at most |
| `==` | equal to |
| `!=` | not equal to |

**Rows that equal some text**

```python
people.loc[people["city"] == "yes"]
```

**Two conditions: both must be true**

```python
people.loc[(people["age"] > 30) & (people["city"] == "yes")]
```

**Change:** the two conditions. Keep the round brackets around each. For "one or the other", use `|` instead of `&`.

**Between two values, both included**

```python
people.loc[people["age"].between(30, 45)]
```

**One of several values**

```python
people.loc[people["name"].isin(["A", "D"])]
```

→ Lessons 1.2, 1.3 and 2.1

## Make and clean columns

**A code such as -99 becomes missing**

```python
people["wage_clean"] = people["wage"].mask(
    people["wage"] == -99
)
```

**Change:** the new name on the left, the old column (both times) and the code.

**A new column from a calculation**

```python
people["weekly_pay"] = people["wage_clean"] * people["hours"]
```

**Change:** the new name and the calculation. You can use `+`, `-`, `*` and `/`.

**Text in one spelling**

```python
people["city"] = people["city"].str.strip().str.lower()
```

This removes spaces at both ends and makes all letters small.

**Words into numbers**

```python
people["in_city"] = people["city"].map({"yes": 1, "no": 0})
```

**Change:** the pairs `"word": number`. A word that is not in the list becomes missing.

**Change one value**

```python
people.loc[people["name"] == "D", "hours"] = 38
```

**Change:** the condition that finds the row, the column and the new value.

**Give a column another name**

```python
people = people.rename(columns={"hours": "hours_per_week"})
```

**Change:** `"old name": "new name"`.

**Sort**

```python
people = people.sort_values("age", ascending=False)
```

**Change:** the column. `False` puts the largest first, `True` the smallest. Without `people =` in front, the table stays as it was.

→ Lessons 1.4 and 2.2

## Count and compare

| I want | Write |
| --- | --- |
| the mean | `people["wage_clean"].mean()` |
| the middle value | `people["wage_clean"].median()` |
| how many have a value | `people["wage_clean"].count()` |
| how many are missing | `people["wage_clean"].isna().sum()` |
| how many meet a condition | `(people["age"] > 30).sum()` |
| the share that meets a condition | `(people["age"] > 30).mean()` |
| how many of each kind | `people["city"].value_counts()` |

**Compare groups**

```python
people.groupby("city")["wage_clean"].agg(
    ["size", "count", "mean"]
)
```

**Change:** the group column, the number column and the list of tools. `size` counts all rows, `count` only rows with a value.

→ Lessons 1.4 and 1.5

## Draw

**Bars: compare a few groups**

```python
means = people.groupby("city")["wage_clean"].mean()

fig, ax = plt.subplots()
ax.bar(means.index, means)
ax.set_xlabel("Lives in a city")
ax.set_ylabel("Mean wage (dollars per hour)")
plt.show()
```

**Dots: how two numbers go together**

```python
fig, ax = plt.subplots()
ax.scatter(people["age"], people["wage_clean"])
ax.set_xlabel("Age (years)")
ax.set_ylabel("Wage (dollars per hour)")
plt.show()
```

**Change:** the columns and the labels. For a line over time, use `ax.plot(years, values)`. For the spread of one column, use `ax.hist(people["age"])`. To keep the picture, write `fig.savefig("my-chart.png")` before `plt.show()`.

→ Lessons 1.5 and 2.2

## Repeat and decide

**Do something for each item**

```python
for limit in [20, 25]:
    print(limit, (people["wage_clean"] > limit).sum())
```

**Change:** the list, the name `limit` (everywhere) and the lines with four spaces in front.

**Collect the results**

```python
results = []
for limit in [20, 25]:
    results.append((people["wage_clean"] > limit).sum())
```

**Decide**

```python
count = 7
if count < 10:
    print("Too few to report")
else:
    print("Enough to report")
```

**Give a step a name**

```python
def share_above(column, limit):
    return (column > limit).mean()

print(share_above(people["age"], 30))
```

**Change:** the name, the inputs in brackets and what comes after `return`.

Every line that starts with `for`, `if`, `else` or `def` ends with a colon. The lines that belong to it start with four spaces. → Lesson 1.6

## Check

**Stop if something is wrong**

```python
assert len(people) == 4, "The number of rows has changed"
```

**Change:** the condition that must be true, and the message. → Lesson 1.7

## Combine tables

**Add columns from a second table**

```python
bonus = pd.DataFrame(
    {"name": ["A", "B", "C"], "bonus": [100, 200, 150]}
)
joined = people.merge(
    bonus, on="name", how="left", validate="many_to_one"
)
```

**Change:** the two tables, and the column that both share. Compare `len(people)` with `len(joined)` afterwards. → Lesson 2.1

## Save

```python
people.to_csv("people-clean.csv", index=False)
```

**Change:** the table and the file name. Use a **new** name, so that you never replace your original file. `index=False` leaves out the row labels.

## You still do not know what to type?

1. Say in one sentence what you want: *from this table, take this column, do this*.
2. Find the closest pattern above and mark the parts you must change.
3. Check the exact column names with `print(people.columns)`.
4. Try it on a table with three rows first.

Something went wrong? See [What does this message mean?](common-problems.md)
