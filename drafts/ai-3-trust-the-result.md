# Can I trust the result?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** [My code runs. Is it right?](lesson-1.7-errors-and-checks.md) You do not need an AI account here. The answers from "AI" are written for this page, so that everybody sees the same ones.

## You will learn

- Check an answer in five steps.
- Test code on a tiny table before you use it on real data.
- Notice when a sentence says more than the number.

## Why it matters

AI writes a wrong answer in the same calm voice as a right one. "It sounds sure" tells you nothing. Neither does "it ran".

You asked for the mean wage of employed people. This came back:

> The average hourly wage is **$19.14**. The data were cleaned and the result is reliable.

```python
import pandas as pd

survey = pd.read_csv("education-wages.csv")
workers = survey.loc[survey["employed"] == 1].copy()

def ai_mean(wages):
    return wages.replace(-99, 0).mean()

print(round(ai_mean(workers["hourly_wage"]), 2))
```

**You should see** `19.14`. AI reported its own code correctly. Is the answer right?

## Five checks

| Check | Question |
| --- | --- |
| 1. Original | Is the original file still the same? |
| 2. Rows | How many rows were used, and who is missing? |
| 3. Tiny table | Does it give the answer I worked out by hand? |
| 4. Another way | Do I get the same number by a different way? |
| 5. Words | Does the sentence say more than the number? |

### Check 1. Is the original still the same?

```python
print(len(survey), (survey["hourly_wage"] == -99).sum())
```

**You should see** `600 44`. Compare with what you wrote down when you first opened the file. If the number of rows or of `-99` codes is different, start again from the original. To check every part of a file, use the [fingerprint](ai-2-let-ai-run-python.md#did-the-original-file-change).

### Check 2. How many rows were used?

```python
print("People:", len(workers))
print("Did not answer:", (workers["hourly_wage"] == -99).sum())
```

**You should see** 492 people, and 44 who did not answer. So a mean of known wages must use 492 − 44 = **448** numbers. Now ask what the code from AI used:

```python
print(workers["hourly_wage"].replace(-99, 0).count())
```

**You should see** `492`. That is 44 too many. You have found the problem.

### Check 3. Try a tiny table

Make three wages: 18, no answer, 24. Work out the mean by hand first: (18 + 24) ÷ 2 = **21**.

```python
tiny = pd.Series([18, -99, 24])
print(ai_mean(tiny))
```

**You should see** `14.0`, not 21. The code counted the missing wage as 0 dollars.

This is the strongest of the five checks, because **the right answer comes from you**. Do not ask AI for the expected answer. It may repeat the same mistake.

### Check 4. Get there another way

```python
known = workers.loc[workers["hourly_wage"] != -99, "hourly_wage"]
print(round(known.sum() / len(known), 2))
```

**You should see** `21.02`. The two numbers differ, so at least one is wrong. Checks 2 and 3 tell you which.

Asking the same AI "are you sure?" is **not** another way. It may change a right answer or defend a wrong one.

### Check 5. Read the sentence again

Suppose the number is right. The sentence can still be wrong.

| AI wrote | What the data show |
| --- | --- |
| "A postgraduate degree raises wages by $11 compared with secondary school." | The mean is $11.27 higher here ($26.76 and $15.49). The two groups may differ in other ways too. |
| "The average worker earns $21.02." | This is the mean of the 448 who answered. The other 44 may be different. |
| "The result is reliable." | This is an opinion. Which check was done? |

Words such as "raises", "because of" and "leads to" say that one thing **causes** another. A mean cannot show that.

## Which check finds it?

<div data-econ-kit>
<fieldset class="quiz"><legend>You asked for the mean wage of people who work at least 35 hours. AI used <code>&gt; 35</code> and got $21.00. The right answer is $21.06. What would make you notice?</legend>
<div><label><input type="radio" name="find"> The number looks strange</label><p><b>No.</b> $21.00 looks normal, and it is only 6 cents away.</p></div>
<div><label><input type="radio" name="find"> The number of people used</label><p class="ok"><b>Yes.</b> The code used 333 people instead of 409. The 76 people who work exactly 35 hours are gone.</p></div>
<div><label><input type="radio" name="find"> An error message</label><p><b>No.</b> <code>&gt;</code> and <code>&gt;=</code> are both correct Python. Python cannot know which one you meant.</p></div></fieldset>
</div>

## When AI makes up a name

Sometimes AI uses a command that does not exist. It looks right, because it is what the command **could** have been called.

```text
survey.average()
```

**You should see** `AttributeError: 'DataFrame' object has no attribute 'average'`. The real name is `.mean()`.

This is the friendly kind of mistake, because Python stops. Look the name up in the official documentation. AI can also make up papers, data sources and quotations, and for those there is no error message. Open every source yourself.

## Put the checks in your notebook

```python
wage = workers["hourly_wage"].mask(workers["hourly_wage"] == -99)

assert len(workers) == 492, "People were lost or added"
assert wage.count() == 448, "Check the missing wages"
assert wage.min() > 0, "There is a wage of zero or less"
print(round(wage.mean(), 2))
```

**You should see** `21.02`. If a later change breaks one of these, the code stops and tells you.

These checks make a mistake less likely. They do not prove that everything is right.

### How much checking is enough?

| What it is for | Check |
| --- | --- |
| A quick look for yourself | Rows, and smallest and largest value |
| A table you show to somebody | All five |
| A number in your thesis or paper | All five, and run everything again from the original file |

## Practise

Each piece of code runs, or almost. The words above it are what you asked for. Find the mistake.

**1. "Count the people who earn more than 20 dollars."**

```python
workers["wage_clean"] = workers["hourly_wage"].mask(workers["hourly_wage"] == -99)
at_most_20 = workers["wage_clean"] <= 20
print(len(workers) - at_most_20.sum())
```

<details><summary>Hint</summary>

Where do the 44 people who did not answer end up?

</details>

<details><summary>Solution 1</summary>

It prints `296`. The code counts everybody who is **not** at 20 or less, and that includes the 44 people who did not answer.

```python
print((workers["wage_clean"] > 20).sum())
```

The right answer is `252`, and 252 + 44 = 296.

</details>

**2. "Give me the mean wage for each level of education."**

```python
print(workers.groupby("education")["wage_clean"].mean().round(2))
```

<details><summary>Hint</summary>

How many levels of education are there? How many lines do you see?

</details>

<details><summary>Solution 2</summary>

There are four levels, but you see eight lines. `college` and ` COLLEGE ` are treated as different. Clean the text first:

```python
workers["level"] = workers["education"].str.strip().str.lower()
print(workers.groupby("level")["wage_clean"].mean().round(2))
```

Now `university` is `22.90`.

</details>

**3. Write it yourself.** AI gives you this function for a growth rate in percent. Test it with an answer you know: from 100 to 150 is 50 percent.

```python
def growth(start, end):
    return 100 * (end - start) / end
```

<details><summary>Solution 3</summary>

```python
print(round(growth(100, 150), 2))
```

It prints `33.33`, not 50. It divides by the end instead of the start. The repair is `/ start`.

Test a fall as well: from 100 to 80 should be −20. And decide what should happen when `start` is 0, because then there is no growth rate.

</details>

## Common problems

**I do not know the right answer. How can I check?** You do not know it for the big table. You can always know it for three rows.

**AI apologizes and gives a new number.** An apology is not a check. Run the tiny table again with the new code.

**The code is too long to check.** Ask for shorter steps, or run it one line at a time and look at the number of rows after each.

**Two AI tools agree.** That helps a little, but both can make the same common mistake. Your tiny table is better evidence.

## Remember

- "It ran" and "it sounds sure" are not checks.
- Original, rows, tiny table, another way, words.
- The number in your paper is yours, not the AI's.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md) · [Does this fit my own data?](topic-own-data.md)*
