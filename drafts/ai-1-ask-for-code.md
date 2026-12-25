# How do I ask AI for Python code?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** Part 1 and the [basic skills check](basic-skills-check.md). You need to be able to read the code that comes back.

You can skip this group of pages. Nothing else on this site needs AI.

## You will learn

- Decide what you may share with an AI tool.
- Write a request that says what you want and what must not change.
- Use AI for four common jobs, one small step at a time.

## First: what may I share?

<div data-econ-kit>
<div class="warn"><b>Before you paste or upload anything</b><p>Never share passwords, names, addresses, or data covered by an agreement or an ethics approval. If you are not sure, do not share. Ask your supervisor or data provider first.</p></div>
</div>

Most of the time AI does not need your data. It needs to know what the table **looks like**. Give it:

- the column names, and what one row is;
- the codes, such as "`-99` means did not answer";
- two or three rows that **you made up**.

Deleting the names is not always enough. A rare job in a small town can still point to one person. Column names can also be confidential.

Check the rules of your course, university and journal too. Some allow AI for code, some want you to say how you used it, and some do not allow it. More help: [May I share this?](https://econ101.net/ai/01_Setup_Guides/Privacy_And_Data.html) and [Say how you used AI](https://econ101.net/ai/walkthroughs/disclosure.html).

## Why a short request goes wrong

Here is a request that many people would write:

```text
Calculate the average wage by education.
```

AI cannot see what is missing here, so it has to guess:

| You did not say | AI may guess | What happens |
| --- | --- | --- |
| `-99` means "did not answer" | It is a real number | The means are far too low |
| Only employed people count | Use all 600 rows | 108 people without a job are counted too |
| `College` and `college` are the same | They are different | You get too many groups |

The code would run each time. You would see no error.

## A request with five parts

| Part | Question it answers |
| --- | --- |
| **Data** | What is one row? Which columns and codes matter? |
| **Goal** | What do I want to know, for whom? |
| **Do not** | What must stay as it is? |
| **Show me** | What do I want back? |
| **My check** | What do I already know about the answer? |

Copy this and change the words in capital letters:

```text
Data: a pandas table called TABLE. One row is ONE PERSON.
Columns: COLUMN (what it means), COLUMN (what it means).
Codes: -99 in COLUMN means "did not answer".

Goal: calculate WHAT, for WHOM, by GROUP.

Do not: change the original columns, drop rows without telling me,
or fill in missing values.

Show me: short code with one step per line, the number of rows used,
and anything you had to assume.

My check: THERE SHOULD BE 4 GROUPS AND 492 PEOPLE.
```

Here it is filled in for the survey from Part 1:

```text
Data: a pandas table called survey. One row is one person.
Columns: education (text), employed (1 = yes, 0 = no), hourly_wage (dollars).
Codes: -99 in hourly_wage means "did not answer".
education has extra spaces and mixed capitals, such as " COLLEGE ".

Goal: the mean hourly wage of employed people, by education.

Do not: change the original columns, drop rows without telling me,
or fill in missing values.

Show me: short code with one step per line, the number of people and of
known wages in each group, and anything you had to assume.

My check: there should be 4 groups and 492 employed people.
```

A good answer looks close to this. You know every line of it from Part 1.

```python
import pandas as pd

survey = pd.read_csv("education-wages.csv")
workers = survey.loc[survey["employed"] == 1].copy()

workers["level"] = workers["education"].str.strip().str.lower()
workers["wage_clean"] = workers["hourly_wage"].mask(workers["hourly_wage"] == -99)

result = workers.groupby("level")["wage_clean"].agg(["size", "count", "mean"])
print(result.round(2))
print("People:", result["size"].sum())
```

**You should see** four groups and `People: 492`. The mean for `university` is `22.90`, from 130 known wages among 145 people.

Your check passed, so the answer is worth a closer look. It is not yet proof. That is the job of [Can I trust the result?](ai-3-trust-the-result.md)

**"Do not" is a request, not a lock.** AI can still miss it. Look for it in the code.

## Four jobs AI is good at

### 1. Explain a line

```text
Explain this line of Python to a beginner, one part at a time.
Then show what it does to a table with three made-up rows.

workers.groupby("level")["wage_clean"].mean()
```

Run the three-row example yourself. If the explanation and the result disagree, believe the result.

### 2. Repair an error

```text
This code stops with the error below. Tell me the cause first.
Then change as little as possible, and tell me which line you changed.

CODE

FULL ERROR MESSAGE

I use Python 3.12 and pandas on a Mac. One row is one person.
```

Read the error message for private information before you paste it. It can contain a file path with your name.

**Watch for a "repair" that hides the problem.** Be careful if the new code deletes rows, fills missing values, or puts `try` and `except` around the error.

### 3. Write one small step

Ask for one step, run it, check it, and then ask for the next.

| Too much at once | One step |
| --- | --- |
| "Clean my data and run the regression." | "Turn `-99` in `hourly_wage` into missing, in a new column." |
| "Make my Table 1." | "Count people and known wages in each group." |

If ten steps come back together and the last number is wrong, you have to search all ten.

### 4. Turn Stata into Python

Suppose your Stata file counts people who earn more than 20 dollars:

```text
count if wage > 20
```

A word-for-word translation looks right:

```python
print((workers["wage_clean"] > 20).sum())
```

**You should see** `252`. Stata shows `296` for the same data. Neither program is broken. Stata treats a missing number as **larger than every number**, so it also counts the 44 people who did not answer. The Stata line should have been `count if wage > 20 & !missing(wage)`, which gives 252.

So ask for the reason too:

```text
Turn this Stata code into pandas. List every place where Stata and pandas
treat missing values, sorting or standard errors differently.
```

Then compare the number of rows and one known result in both programs. See [Why is my result different from Stata?](topic-stata-differences.md)

## Keep learning while you use it

- **Try first.** Write your own line, even a wrong one. Then ask what is wrong with it.
- **Ask for a hint, not the answer:** "Do not give me the code. Ask me one question that helps me find the mistake."
- **Say it in your own words.** If you cannot explain a line, do not put it in your paper yet.

## Practise

**1. Find what is missing.** What would AI have to guess here?

```text
Merge my two files and tell me the average income.
```

<details><summary>Solution 1</summary>

At least four things: which column links the files, what one row is in each file, what to do with people who are in only one file, and which codes mean "missing". It also does not say whose income, or in which unit.

</details>

**2. Make it safe.** A classmate wants to paste this row and ask how to clean it. What should they send instead?

```text
name: (a real name)   town: (a small town)   job: mayor   income: 81250
```

<details><summary>Solution 2</summary>

Leave out the real row. Send the column names that matter, if those are not confidential, and rows they made up, such as `job: teacher, income: 50000` and `job: nurse, income: -99`. The town and the job "mayor" would point to one person even without the name.

</details>

**3. Write it yourself.** Write a five-part request for this: the share of employed people who work at least 35 hours a week. The column is `hours_per_week`.

<details><summary>Solution 3</summary>

```text
Data: a pandas table called survey. One row is one person.
Columns: employed (1 = yes, 0 = no), hours_per_week (number).

Goal: the share of employed people who work at least 35 hours a week.
"At least" includes exactly 35.

Do not: change the original columns or drop rows without telling me.

Show me: short code, the number of people at 35 hours or more,
and the number of employed people.

My check: 492 employed people. The share must be between 0 and 1.
```

The answer is 409 of 492, about 0.83. If you get 333, the code used `>` instead of `>=`.

```python
print((workers["hours_per_week"] >= 35).sum(), len(workers))
print(round((workers["hours_per_week"] >= 35).mean(), 2))
```

</details>

## Common problems

**The code uses a column you do not have.** AI guessed the name. Paste the output of `print(survey.columns)` after checking that the names are not confidential.

**Every answer makes it worse.** Stop. Start a new chat with the five parts and the last version that worked.

**It uses a package you do not know.** Ask for the same thing "using only pandas". Do not install a package only because AI named it. Look for its official website first.

**It says "I tested this".** Ask for the code and the output, and run it yourself.

## Remember

- Share what the table looks like, not the people in it.
- Data, goal, do not, show me, my check.
- One small step at a time.

**Next:** [How do I let AI run Python for me?](ai-2-let-ai-run-python.md)
