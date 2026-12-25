# 1.4 Why is the average wage so low?

*Draft for review. Not published. All people and numbers are made up.*

*Before publishing: use the same one-line reading as Lesson 1.3. The main site refuses requests from Python (error 403), so read this tutorial's copy.*

**Before this page:** you can read a table, choose a column and choose rows (Lessons 1.2 and 1.3).

## You will learn

- Make a new column.
- Tell a real number from a code that means "no answer".
- Turn that code into a missing value, and count how many there are.
- Fix the most common problems on your own.

## Why it matters

Survey files often use a number such as `-99` for "did not answer". Python does not know that. It counts `-99` as a wage, gives you an average, and shows no error.

## Start with three people

```python
import pandas as pd

people = pd.DataFrame({
    "person": ["A", "B", "C"],
    "wage": [18, -99, 24],
    "hours": [40, 40, 20],
})
people
```

Before you run the next line, make a guess:

<div data-econ-kit>
<div class="play" data-guess data-tool="Python">
<div class="hd"><p class="kind">Guess</p><b>What will Python print?</b><p>The wages are 18, −99 and 24.</p></div>
<div class="bd"><div class="codeb"><span>print(people["wage"].mean())</span></div>
<div class="needjs"><small class="t">My guess</small><b class="gv">?</b><input type="range" min="-60" max="60" value="0" aria-label="My guess"><div class="axis" aria-hidden="true"><span style="left:0.00%">−60</span><span style="left:25.00%">−30</span><span style="left:50.00%">0</span><span style="left:75.00%">30</span><span style="left:100.00%">60</span></div><div class="cmp" hidden aria-hidden="true"></div><div class="btns"><button type="button" class="btn main" disabled>Compare with Python</button><button type="button" class="btn quiet">I have no idea</button></div></div><div class="fb" aria-live="polite"></div>
<ol class="calc"><li><small>1. Python adds</small>18 − 99 + 24 = −57</li><li><small>2. It divides by 3</small>−57 ÷ 3 = −19</li><li><small>Without the −99</small>(18 + 24) ÷ 2 = 21</li></ol><script type="application/json">{"answer": -19, "none": "Python counts `-99` as a real wage. It does not know that it means “did not answer”.", "right": "You remembered that Python counts `-99` as a real wage.", "cases": {"21": ["You did what a person would do.", "You left out `-99`. Python did not, because nobody told it to."], "14": ["You counted the missing wage as 0.", "B did not earn 0 dollars. We do not know what B earned."], "47": ["You read −99 as 99.", "The minus sign counts."]}}</script></div>
</div>
</div>

```python
print(people["wage"].mean())
```

**You should see** `-19.0`. Nobody earns a negative wage. Python did the sum correctly: (18 − 99 + 24) ÷ 3. The problem is that `-99` is not a wage. It means B did not answer.

## Plan the steps in words

1. Find the rows where the wage is `-99`.
2. Make a new column in which those wages are empty.
3. Count how many are empty.
4. Calculate the mean again.

Now turn each step into one line of code.

## Step 1. Find the code

```python
print(people["wage"] == -99)
```

**You should see** one answer per person: `False`, `True`, `False`. The two equals signs `==` ask a question: "is it equal?" A single `=` stores something.

## Step 2. Make a clean column

```python
people["wage_clean"] = people["wage"].mask(
    people["wage"] == -99
)
people
```

The first line was too long, so it goes on below. Inside open brackets you may start a new line where you like.

**What changed:**

| person | wage | → | wage_clean |
| --- | --- | --- | --- |
| A | 18 | stays | 18.0 |
| B | -99 | becomes empty | NaN |
| C | 24 | stays | 24.0 |

`NaN` is how pandas shows a **missing value**: there is no number here. The old column is still there, so you can always compare. The wages now show `.0` because a column with `NaN` stores its numbers as decimals.

### How to read this line

```text
table["new column"] = table["old column"].mask( condition )
```

| Part | What you put there | Quotes? |
| --- | --- | --- |
| `table` | The name you gave the table, here `people` | No |
| `"new column"` | Any new name you like | Yes |
| `"old column"` | A column that already exists, spelled exactly | Yes |
| `.mask( )` | Copy it as it is. It empties the rows where the condition is true | No |
| `condition` | A yes/no question about each row | Only around text |

In words: *make a new column from the old one, and leave it empty wherever the condition is true.*

## Step 3. Count the missing values

```python
print(people["wage_clean"].isna().sum())
```

**You should see** `1`. `.isna()` asks "is it missing?" for each row, and `.sum()` counts the yes answers.

## Step 4. Calculate again

```python
print(people["wage_clean"].mean())
```

**You should see** `21.0`. Check it by hand: (18 + 24) ÷ 2 = 21. `mean()` skips missing values, so it divides by 2, not 3.

## A new column can also be a calculation

```python
people["weekly_pay"] = people["wage_clean"] * people["hours"]
people
```

**You should see** 720 for A, `NaN` for B and 480 for C. Python did the calculation once for every row. B's weekly pay is missing because B's wage is missing.

## Now use the survey

The survey has 600 made-up people. Its codebook says: a **blank** wage means the person is not employed, and **`-99`** means an employed person did not report a wage.

This is the file from Lesson 1.3. If you do not have it, download [the survey file](https://econ101.net/course-files/education-wages.csv) in your browser and put it in the same folder as your notebook. In Colab, click the folder icon on the left and upload it there.

```python
survey = pd.read_csv("education-wages.csv")
workers = survey.loc[survey["employed"] == 1].copy()

print(len(workers))
print(round(workers["hourly_wage"].mean(), 2))
```

**You should see** `492` workers and a mean of `10.29`. This mistake is harder to spot: 10.29 looks like a possible wage. `.copy()` makes `workers` a table of its own, so you can safely add columns to it.

Look at the smallest value before you trust a mean:

```python
print(workers["hourly_wage"].min())
```

**You should see** `-99.0`. Now use the same steps as before.

```python
workers["wage_clean"] = workers["hourly_wage"].mask(
    workers["hourly_wage"] == -99
)

print(workers["wage_clean"].isna().sum())
print(workers["wage_clean"].count())
print(round(workers["wage_clean"].mean(), 2))
```

**You should see** `44` missing, `448` reported and a mean of `21.02`. Check: 44 + 448 = 492, so nobody was lost.

Even a few codes are enough to spoil a mean. Take a smaller group, the 267 people from Lesson 1.3 who are aged 25 to 55 and work at least 35 hours a week. Of these, 21 did not report a wage. **Move the slider** to let their codes slip in one by one:

<div data-econ-kit>
<div class="work" id="slide"><label class="lab" for="slips">How many −99 codes slip into the average? <output id="slipn">0 of 21</output></label>
<input type="range" id="slips" min="0" max="21" value="0"><div class="ends"><span>none</span><span>all 21</span></div>
<span class="figure" id="slipm">$21.09</span><span id="slipt">average of 246 numbers, all of them wages</span></div>
</div>

**A sentence you can write:** *Among 492 workers in this made-up survey, 448 reported a wage. Their mean wage was 21.02 dollars an hour.*

<div data-econ-kit>
<div class="row"><details class="branch"><summary><small>Side path</small>Does it matter who did not answer?</summary><p>Yes. If the people who did not answer differ from those who did, the mean can be misleading even after cleaning. Lesson 2.4 shows how to test an idea like this with data you make yourself.</p></details>
<p>This says nothing about the 44 who did not answer. Their wages could be higher or lower.</p></div>
</div>

## Practise

**1. Fill in the blanks.** In this small table, `-1` means "not reported". Replace each `___`.

```text
homes = pd.DataFrame({"rent": [900, -1, 600]})
homes["rent_clean"] = homes[___].mask(homes["rent"] == ___)
print(homes["rent_clean"].mean())
```

<details><summary>Hint</summary>

The first blank is a column name, so it needs quotes. The second is a number, so it does not.

</details>

<details><summary>Solution 1</summary>

```python
homes = pd.DataFrame({"rent": [900, -1, 600]})
homes["rent_clean"] = homes["rent"].mask(homes["rent"] == -1)
print(homes["rent_clean"].mean())
```

The mean is `750.0`.

</details>

**2. Find the mistake.** This code runs without an error. Why is the answer wrong?

```python
wrong = workers["hourly_wage"].replace(-99, 0)
print(round(wrong.mean(), 2))
```

<details><summary>Solution 2</summary>

It shows `19.14`. The code says that 44 people earn nothing. They do have a wage, but we do not know it. "Unknown" and "zero" are different. The number looks sensible, so only knowing the data will tell you it is wrong.

</details>

**3. Write it yourself.** Some education answers have extra spaces or capital letters, such as `" COLLEGE "`. Make a column `education_clean` in which each level is written in one way. Two tools help: `.str.strip()` removes spaces at both ends, and `.str.lower()` makes letters small.

Write the steps in words first. Then check your work:

```text
print(workers["education_clean"].nunique())
```

It should show `4`, the number of education levels.

<details><summary>Solution 3</summary>

```python
level = workers["education"].str.strip()
workers["education_clean"] = level.str.lower()
print(workers["education"].nunique())
print(workers["education_clean"].nunique())
```

Before cleaning there are `8` different spellings. Afterwards there are `4`.

</details>

## Common problems

**The table did not change.** You sorted or cleaned it, but it looks the same. Most tools give you a new result and leave the old table alone. Store the result with `=`:

```python
people = people.sort_values("wage_clean")
```

**You changed a value, but it is still there.** You may also see `ChainedAssignmentError`, or `SettingWithCopyWarning` in an older pandas. This happens when you choose the rows first and the column second, as in `people[people["person"] == "B"]["hours"] = 30`. You changed a temporary copy. Choose both in one step:

```python
people.loc[people["person"] == "B", "hours"] = 30
```

**You looked for missing values and found none.** `people["wage_clean"] == float("nan")` is never true, because a missing value is not equal to anything. Use `.isna()`.

**`FileNotFoundError`.** Python is looking in a different folder. Move `education-wages.csv` next to your notebook and check that the name is exactly the same.

**`KeyError: 'wage_clean'`.** The column does not exist yet, or its name is spelled differently. Run `print(people.columns)` to see the exact names. Then check that you ran the cell that makes the column.

### If you are still stuck

1. Read the **last line** of the error message.
2. Print the table just before the line that fails. Is it what you expected?
3. Try the same line on a table with three rows.
4. Change **one** thing and run it again.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- Read the codebook and look at the smallest and largest values **before** you calculate a mean.
- Missing, zero and `-99` mean different things.
- Keep the original column. Put the clean values in a new one.
- Report how many people your number is based on.
