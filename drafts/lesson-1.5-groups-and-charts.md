# 1.5 Do people with more education earn more?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** you can clean a wage column (Lesson 1.4).

## You will learn

- Calculate a mean for each group.
- Show how many people each mean is based on.
- Draw a clear bar chart.

## Why it matters

Many questions in economics compare groups. A group mean is easy to calculate and easy to misread: it hides how many people are behind it, and it does not tell you **why** the groups differ.

## Start with four people

```python
import pandas as pd

people = pd.DataFrame({
    "education": [
        "college", "college", "university", "university"
    ],
    "wage": [18, 22, 30, None],
})
people
```

`None` means that there is no value. pandas shows it as `NaN`.

**Guess first.** What is the mean wage in each group?

```python
print(people.groupby("education")["wage"].mean())
```

**You should see** `20.0` for college and `30.0` for university. The line inside `print( )` does three things, one after the other. Run them one at a time:

<div data-econ-kit>
<div class="play" data-watch>
<div class="hd"><p class="kind">Watch</p><b>How do four people become two means?</b><p>The same line, cut into small steps.</p></div>
<div class="bd"><div class="duo"><div class="codeb"><button type="button">groups = people.groupby("education")</button><button type="button">wages = groups["wage"]</button><button type="button">means = wages.mean()</button><button type="button">print(means)</button></div>
<ol class="stack"><li data-line="0"><p>Python puts rows with the same education together. Nothing is calculated yet.</p><table><thead><tr><th>row</th><th>education</th><th>wage</th></tr></thead><tbody><tr class="hot"><td>0</td><td>college</td><td>18.0</td></tr><tr class="hot"><td>1</td><td>college</td><td>22.0</td></tr><tr><td>2</td><td>university</td><td>30.0</td></tr><tr><td>3</td><td>university</td><td>NaN</td></tr></tbody></table></li>
<li data-line="1"><p>From each group, it takes only the wage column.</p><table><thead><tr><th>group</th><th>wage</th></tr></thead><tbody><tr class="hot"><td>college</td><td>18.0, 22.0</td></tr><tr><td>university</td><td>30.0, NaN</td></tr></tbody></table></li>
<li data-line="2"><p>One mean for each group: (18 + 22) ÷ 2, and 30 ÷ 1. The missing wage is skipped.</p><table><thead><tr><th>education</th><th>wage</th></tr></thead><tbody><tr class="hot"><td>college</td><td>20.0</td></tr><tr class="hot"><td>university</td><td>30.0</td></tr></tbody></table></li>
<li data-line="3"><p>The two answers come back as one small table.</p><table><thead><tr><th>education</th><th>wage</th></tr></thead><tbody><tr><td>college</td><td>20.0</td></tr><tr><td>university</td><td>30.0</td></tr></tbody></table></li></ol></div>
<p class="sr" aria-live="polite"></p><div class="btns needjs"><button type="button" class="btn">Back</button><button type="button" class="btn main">Run the next line</button><div class="dots" aria-hidden="true"></div></div></div>
</div>
</div>

The university mean rests on **one** person. The table does not warn you.

## Show the number of people too

```python
groups = people.groupby("education")
print(groups["wage"].agg(["size", "count", "mean"]))
```

| Word | What it gives |
| --- | --- |
| `size` | All rows in the group |
| `count` | Rows with a wage |
| `mean` | The mean of those wages |

**You should see** a `size` of 2 for both groups, but a `count` of 1 for university.

### Pattern card: compare groups

```text
table.groupby("group column")["number column"].agg([ tools ])
```

| Blank | What you put there | Quotes? |
| --- | --- | --- |
| `table` | The name of your table | No |
| `"group column"` | The column that says which group a row is in | Yes |
| `"number column"` | The column to calculate with | Yes |
| `tools` | One or more of `"size"`, `"count"`, `"mean"`, `"median"` | Yes |

In words: *split the table by this column, take that column, and calculate these things.*

## Now use the survey

*This page uses `education-wages.csv`, the survey file from Lesson 1.3.*

**Plan in words:**

1. Read the file and keep the employed people.
2. Clean the wage, as in Lesson 1.4.
3. Clean the education text, so that each level has one spelling.
4. Compare the groups.

```python
survey = pd.read_csv("education-wages.csv")
workers = survey.loc[survey["employed"] == 1].copy()
workers["wage_clean"] = workers["hourly_wage"].mask(
    workers["hourly_wage"] == -99
)
level = workers["education"].str.strip()
workers["education_clean"] = level.str.lower()

groups = workers.groupby("education_clean")
table = groups["wage_clean"].agg(["size", "count", "mean"])
print(table.round(2))
```

**You should see:**

| education | size | count | mean |
| --- | --- | --- | --- |
| college | 147 | 134 | 19.32 |
| postgraduate | 90 | 89 | 26.76 |
| secondary | 110 | 95 | 15.49 |
| university | 145 | 130 | 22.90 |

Check: the four counts add up to 448, the number of reported wages in Lesson 1.4. The groups are in alphabetical order, which is not helpful here. Put them in order of education:

```python
order = ["secondary", "college", "university", "postgraduate"]
table = table.loc[order]
print(table.round(2))
```

## Draw it

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.bar(table.index, table["mean"])
ax.set_ylabel("Mean hourly wage (dollars)")
ax.set_title("Workers with a reported wage, made-up survey")
plt.show()
```

**You should see** four bars that rise from left to right.

| Line | What it does |
| --- | --- |
| `fig, ax = plt.subplots()` | Makes an empty chart. Copy it as it is |
| `ax.bar(names, heights)` | Draws one bar for each name |
| `ax.set_ylabel(...)` | Says what is measured, with the unit |
| `ax.set_title(...)` | Says who is in the chart |
| `plt.show()` | Shows the finished chart |

**Which chart?** Bars compare a few groups. A line shows change over time. Dots show how two numbers go together.

## Say what you found

*Among 448 workers who reported a wage in this made-up survey, the mean rose from 15.49 dollars an hour (secondary, 95 people) to 26.76 (postgraduate, 89 people).*

<div data-econ-kit>
<fieldset class="quiz"><legend>Which of these sentences could you also write?</legend>
<div><label><input type="radio" name="claim"> Education raises wages by about 11 dollars an hour.</label><p><b>Not quite.</b> “Raises” says that education is the cause. The groups may differ in other ways too, such as ability or age.</p></div>
<div><label><input type="radio" name="claim"> Everyone with a postgraduate degree earns more than everyone with secondary education.</label><p><b>Not quite.</b> Means say nothing about each person. Some people in the lower group earn more than some in the higher one.</p></div>
<div><label><input type="radio" name="claim"> In this survey, the mean wage is about 11 dollars higher for postgraduates than for people with secondary education.</label><p class="ok"><b>Yes.</b> It describes these people and does not say why they differ. Part 2 returns to the why.</p></div></fieldset>
</div>

## Practise

**1. Fill in the blanks.** Show the size and the mean of `hours_per_week` for each education level.

```text
groups = workers.groupby(___)
hours = groups["hours_per_week"].agg(["size", ___])
print(hours.round(2))
```

<details><summary>Solution 1</summary>

```python
groups = workers.groupby("education_clean")
hours = groups["hours_per_week"].agg(["size", "mean"])
print(hours.round(2))
```

The sizes should be the same as before: 147, 90, 110 and 145.

</details>

**2. Change it.** Repeat the wage table for workers **older than 40**. Before you run it, say whether the counts will go up or down.

<details><summary>Solution 2</summary>

```python
older = workers.loc[workers["age"] > 40]
groups = older.groupby("education_clean")
older_table = groups["wage_clean"].agg(
    ["size", "count", "mean"]
)
print(older_table.loc[order].round(2))
```

The counts go down to 51, 64, 81 and 41. The means are 16.33, 20.19, 23.27 and 27.77. The order of the groups is the same.

</details>

**3. Write it yourself.** Draw a bar chart of the number of reported wages in each group. Give it a label and a title.

<details><summary>Solution 3</summary>

```python
fig, ax = plt.subplots()
ax.bar(table.index, table["count"])
ax.set_ylabel("Number of workers")
ax.set_title("Workers with a reported wage, made-up survey")
plt.show()
```

The highest bar is college, with 134.

</details>

## Common problems

**One group appears twice.** `" COLLEGE "` and `"college"` are different text to Python. Clean the text first, then group.

**The numbers of people do not add up.** `count` leaves out missing values and `size` does not. Show both.

**One mean is very high or very low.** Look at `count`. A mean of three people can change a lot when one person changes.

**`KeyError` after `.loc[order]`.** One of the names in your list does not match the groups. Run `print(table.index)` to see them.

**`TypeError` when you ask for a mean.** The column contains text. Check it with `print(workers.dtypes)`.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- Grouping is: split, calculate, put together.
- Never show a mean without the number of people.
- A chart needs a unit, and must say who is in it.
- A difference between groups is not yet a cause.
