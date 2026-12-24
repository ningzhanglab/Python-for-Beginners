# 1.7 My code runs. Is it right?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** Lessons 1.1 to 1.6.

## You will learn

- Read an error message and find the line to correct.
- Find a mistake that gives no error message.
- Add checks that stop the code when something is wrong.

## Why it matters

There are two kinds of mistakes. In the first, the code stops and tells you. In the second, it runs and gives you a wrong number. The second is more dangerous, because it can end up in your paper.

## Kind 1: the code stops

```python
import pandas as pd

people = pd.DataFrame({
    "city": ["yes", "yes", "no"],
    "wage": [18, 30, 24],
})
```

Now run this line. It fails on purpose.

```text
people.groupby("City")["wage"].mean()
```

**You should see** a long message that ends with:

```text
KeyError: 'City'
```

Do not read all of it. Follow the same steps every time:

1. **Read the last line.** It names the kind of error, and often the exact word.
2. **Find your own line.** An arrow points at it. Skip the lines from inside pandas.
3. **Look at the values.** Here: `print(people.columns)`. The column is called `city`.
4. **Change one thing** and run it again.

```python
print(people.groupby("city")["wage"].mean())
```

**You should see** `24.0` for both groups.

| Last line starts with | Usually means | Look at |
| --- | --- | --- |
| `NameError` | Python does not know this name | Spelling, quotes, cells not run |
| `KeyError` | No column with this name | `table.columns` |
| `TypeError` | Text and numbers are mixed, or the wrong bracket was used | `table.dtypes`, the brackets |
| `SyntaxError` | A sign is missing or wrong | Brackets, colon, quotes, also in the line above |
| `IndentationError` | The spaces at the start are wrong | Four spaces after a colon |
| `FileNotFoundError` | The file is not in this folder | Folder and file name |
| `ValueError` | The kind of value is right, but the value does not fit | The value itself |

## Kind 2: the code runs, but the number is wrong

*The next cell uses `education-wages.csv`, the survey file from Lesson 1.3.*

Someone wants the mean wage of all workers and writes:

```python
survey = pd.read_csv("education-wages.csv")
workers = survey.loc[survey["employed"] == 1].copy()

workers["wage_new"] = workers["hourly_wage"].replace(-99, 0)
print(round(workers["wage_new"].mean(), 2))
```

**You should see** `19.14`. There is no error, and 19.14 looks like a normal wage. An AI assistant or a colleague could easily give you this code.

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. What is wrong with this code?</legend>
<div><label><input type="radio" name="silent"> It rounds too early</label><p><b>Not quite.</b> The rounding happens at the very end and changes almost nothing.</p></div>
<div><label><input type="radio" name="silent"> It treats “not reported” as a wage of zero</label><p class="ok"><b>Yes.</b> 44 people did not answer. The code says that they earn nothing.</p></div>
<div><label><input type="radio" name="silent"> It uses the wrong people</label><p><b>Not quite.</b> The people are right: all 492 workers.</p></div></fieldset>
</div>

### Check it with a table you can do by hand

Three people: 18, not reported, 24. The right mean is 21.

```python
test = pd.Series([18, -99, 24])
print(test.replace(-99, 0).mean())
print(test.mask(test == -99).mean())
```

**You should see** `14.0`, then `21.0`. The first method is wrong: it treats "not reported" as a wage of zero.

Use the method that passed the test:

```python
workers["wage_clean"] = workers["hourly_wage"].mask(
    workers["hourly_wage"] == -99
)
print(round(workers["wage_clean"].mean(), 2))
```

**You should see** `21.02`.

<div data-econ-kit>
<div class="work" id="demo">
<fieldset class="choice"><legend>What should −99 become?</legend>
<label><input type="radio" name="code" value="a" checked> Zero</label><label><input type="radio" name="code" value="b"> Missing</label></fieldset>
<div class="result" aria-live="polite"><div class="view a"><span class="figure">$19.14</span><span>average of 492 numbers, 44 of them invented zeros</span></div>
<div class="view b"><span class="figure">$21.02</span><span>average of 448 reported wages, 44 not reported</span></div></div>
</div>
<p class="say a">With zeros, the average is <span class="live">$19.14</span>. It looks normal, and there is no error.</p>
<p class="say b">With missing values, the average is <span class="live">$21.02</span>. It describes the 448 people who answered.</p>
</div>

### Three checks that find most silent mistakes

| Check | Question to ask | Code |
| --- | --- | --- |
| Small example | Does it give the answer I worked out by hand? | A table with three rows |
| Number of rows | Did I lose or gain people? | `len(table)` before and after |
| Smallest and largest | Are these values possible? | `.min()` and `.max()` |

## Let the code check itself

`assert` means "this must be true". If it is true, nothing happens. If not, the code stops.

```python
clean = workers["wage_clean"]

assert len(workers) == 492
assert clean.min() > 0, "There is a wage of zero or less"
assert clean.count() + clean.isna().sum() == len(workers)
```

**You should see** nothing. All three checks passed.

### Pattern card: write a check

```text
assert condition, "message"
```

| Blank | What you put there |
| --- | --- |
| `condition` | Something that must be true |
| `"message"` | What you want to read when it is not. You may leave it out |

Now try a check that fails:

```text
new = workers["wage_new"]
assert new.min() > 0, "There is a wage of zero or less"
```

**You should see** `AssertionError: There is a wage of zero or less`. The check found the mistake that the mean was hiding.

## Practise

**1. Repair it.** This code stops. Read the last line, then correct it.

```text
for wage in [18, 30, 24]
    print(wage)
```

<details><summary>Solution 1</summary>

The last line is `SyntaxError: expected ':'`. The first line needs a colon at the end.

```python
for wage in [18, 30, 24]:
    print(wage)
```

</details>

**2. Find the silent mistake.** This should count the workers who earn less than 15 dollars. It shows `89`. Why is that wrong?

```python
print(len(workers.loc[workers["hourly_wage"] < 15]))
```

<details><summary>Hint</summary>

Which column does it use? What is the smallest value in it?

</details>

<details><summary>Solution 2</summary>

It uses the raw column, so everyone with `-99` is counted as earning less than 15.

```python
print(len(workers.loc[workers["wage_clean"] < 15]))
```

The right answer is `45`. The other 44 did not report a wage.

</details>

**3. Write it yourself.** Write one `assert` that stops the code if any worker is younger than 18 or older than 67.

<details><summary>Solution 3</summary>

```python
assert workers["age"].between(18, 67).all(), "Check the ages"
```

`.between(18, 67)` includes both ends, and `.all()` asks whether every answer is yes. Two separate lines with `.min()` and `.max()` are just as good.

</details>

## Common problems

**You changed many things and now it is worse.** Go back to the last version that ran. Then change one thing at a time.

**It worked yesterday but not today.** Your notebook used something you have since deleted, or a cell you ran in a different order. Restart and run everything from the top. Do this before you share any result.

**The error points at a line that looks fine.** Look at the line **above** it. A missing bracket or quote is often reported one line late.

**You cannot find the cause.** Make the problem smaller. Keep the three lines that matter and a table with three rows. You will often see the answer while doing this. If not, you now have something clear to show to another person.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- Last line, own line, look at the values, change one thing.
- "It runs" does not mean "it is right".
- Work out a small example by hand and compare.
- Restart and run everything from the top before you trust a result.

**Now test yourself:** [Can you work with a table you have not seen?](basic-skills-check.md) If you can do those tasks, you have the basics of Python.
