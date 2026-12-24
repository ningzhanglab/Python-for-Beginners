# 1.3 Who is in this survey?

*Draft for review. Not published. All people and numbers are made up.*

*Before publishing: a copy of the survey is ready in this tutorial's `data` folder. Once it is online, replace the download below with one line that reads it.*

**Before this page:** you know which parts of a line to fill in (Lesson 1.2).

## You will learn

- Read a table from a file and check it.
- Choose the columns you need.
- Choose rows with one or two conditions.

## Why it matters

Before you calculate anything, you should know who is in the data. A mean for all adults and a mean for full-time workers answer different questions.

## Read the file

Download the survey in your browser:

<div data-econ-kit>
<ul class="files"><li><a href="https://econ101.net/course-files/education-wages.csv" download>education-wages.csv</a><span>The survey, 600 made-up people.</span></li><li><a href="https://econ101.net/course-files/data-dictionary.md" download>data-dictionary.md</a><span>What each column and code means.</span></li></ul>
</div>

Then put it where your notebook can find it:

<div data-econ-kit>
<div class="tabs"><p class="lab">Where do you run Python?</p><fieldset><legend class="sr">Where do you run Python?</legend><label><input type="radio" name="place" value="a" checked>In Colab</label><label><input type="radio" name="place" value="b">On my computer</label></fieldset>
<div class="pa"><p>Click the folder icon on the left and upload the file there. Colab removes it when the session ends, so upload it again next time.</p></div>
<div class="pb"><p>Put the file in the same folder as your notebook.</p></div></div>
</div>

```python
import pandas as pd

survey = pd.read_csv("education-wages.csv")
print(survey.shape)
```

**You should see** `(600, 6)`: 600 rows and 6 columns. A **CSV** file is a plain table that any program can open.

## Look before you calculate

```python
survey.head()
```

**You should see** the first five rows. Ask one question: **what is one row?** Here it is one person. The numbers 0, 1, 2 on the far left are row labels added by pandas. They are not part of the data, and counting starts at 0.

```python
print(survey.columns)
```

**You should see** the six exact column names. The codebook explains them:

| Column | Meaning |
| --- | --- |
| `person_id` | Number of the person |
| `age` | Age in years |
| `education` | Highest level completed |
| `employed` | `1` yes, `0` no |
| `hours_per_week` | Usual weekly hours; `0` if not employed |
| `hourly_wage` | Dollars per hour; blank or `-99` needs care, see Lesson 1.4 |

## Choose columns

```python
print(survey["age"].min(), survey["age"].max())
```

**You should see** `18 67`. For **one** column, use one pair of brackets. For **several**, put a list inside:

```python
survey[["age", "education"]].head()
```

**You should see** only two columns. The outer brackets mean "take out". The inner ones make a list of names.

## Choose rows

**Plan in words:** *Keep the people who are employed. Then count them.*

```python
workers = survey.loc[survey["employed"] == 1]
print(len(workers))
```

**You should see** `492`. `len( )` counts rows.

<div data-econ-kit>
<fieldset class="quiz"><legend>How many rows does <code>survey</code> have now?</legend>
<div><label><input type="radio" name="rows"> 600</label><p class="ok"><b>Yes.</b> The result was stored under a new name, <code>workers</code>. The table <code>survey</code> did not change.</p></div>
<div><label><input type="radio" name="rows"> 492</label><p><b>Not quite.</b> That is <code>workers</code>. Choosing rows makes a new table and leaves the old one alone.</p></div>
<div><label><input type="radio" name="rows"> 108</label><p><b>Not quite.</b> That is the number of people who were left out.</p></div></fieldset>
</div>

**What happened:** pandas asked the question for every row and kept the rows with `True`.

| person_id | employed | Is it equal to 1? | Kept? |
| --- | --- | --- | --- |
| 1 | 1 | True | Yes |
| someone not employed | 0 | False | No |

## Two conditions at once

**Guess first.** How many of the 600 people are between 25 and 55 years old **and** work at least 35 hours a week?

```python
old_enough = survey["age"] >= 25
not_too_old = survey["age"] <= 55
long_hours = survey["hours_per_week"] >= 35

sample = survey.loc[old_enough & not_too_old & long_hours]
print(len(sample))
```

**You should see** `267`. Each condition leaves fewer people:

<div data-econ-kit>
<div class="bars flow"><span>In the survey</span><div class="bar1"><i style="--v:600"></i><b>600</b></div><span>Aged 25 to 55</span><div class="bar1"><i style="--v:392"></i><b>392</b></div><span>At least 35 hours</span><div class="bar1"><i style="--v:267"></i><b>267</b></div></div>
</div>

The sign `&` means "and": all conditions must be true. Giving each condition a name keeps the line short and easy to read. For "or", use `|`.

**A sentence you can write:** *The sample has 267 of 600 people: those aged 25 to 55 who work at least 35 hours a week.*

## Practise

**1. Fill in the blanks.** Count the people older than 60.

```text
older = survey.loc[survey[___] > ___]
print(len(older))
```

<details><summary>Solution 1</summary>

```python
older = survey.loc[survey["age"] > 60]
print(len(older))
```

There are `84`.

</details>

**2. Change it.** In the sample above, change the lowest age from 25 to 18. Will the sample get larger or smaller? Say why before you run it.

<details><summary>Solution 2</summary>

```python
adult = survey["age"] >= 18
younger_too = survey.loc[adult & not_too_old & long_hours]
print(len(younger_too))
```

The sample gets larger: `314` people. The condition is easier to meet, so nobody drops out and some people come in.

</details>

**3. Write it yourself.** How many employed people work **fewer** than 35 hours a week?

<details><summary>Hint</summary>

You need two conditions. People who are not employed have 0 hours, so the hours alone are not enough.

</details>

<details><summary>Solution 3</summary>

```python
employed = survey["employed"] == 1
short_hours = survey["hours_per_week"] < 35
part_time = survey.loc[employed & short_hours]
print(len(part_time))
```

There are `83`. If you got 191, you also counted the people who are not employed.

</details>

## Common problems

**`FileNotFoundError`.** Python looks in the folder where the notebook runs. Move the file next to the notebook and check the name. Downloading twice can give you `education-wages (1).csv`.

**`KeyError`.** The column name does not match exactly. Run `print(survey.columns)` and copy the name.

**`KeyError` when you choose two columns.** One pair of brackets is missing. Write `survey[["age", "education"]]`.

**`ValueError: The truth value of a Series is ambiguous`.** You used the word `and`, or left out the round brackets. Write `(first condition) & (second condition)`.

**The row labels have gaps.** After choosing rows you may see 0, 1, 2, 5. Each label stays with its row. Nothing is wrong.

## Checkpoint: you can run Python

Before you go on, check that you can do these three things without looking:

- Open a notebook and run it from the top.
- Change one number or condition.
- Say why the result changed.

If one of them is hard, repeat the second exercise of Lessons 1.1, 1.2 and 1.3.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- First ask: what is one row, how many rows are there, and what do the columns mean?
- One column: `table["a"]`. Several: `table[["a", "b"]]`.
- Join conditions with `&` and put each one in round brackets.
- Always report which people you kept.
