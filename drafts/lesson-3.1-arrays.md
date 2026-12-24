# 3.1 How does a computer calculate many rows at once?

*Draft for review. Not published. All data on this page are made up.*

**Before this page:** you can write a loop and a function (Lesson 1.6) and read a regression (Lesson 2.3).

**Do you need Part 3?** Not for a course paper with data. Read it if you want to solve economic models with a computer.

## You will learn

- Calculate with a whole column of numbers at once.
- Read the shape of an array.
- Multiply a table of quantities by a list of prices.

## Why it matters

Economic models are full of the same small calculation, repeated for many people, prices or years. An **array** is a block of numbers that you can calculate with in one step.

## From a loop to an array

Three people get a raise of 10 percent.

```python
import numpy as np

wages = np.array([18, 30, 24])
print((wages * 1.1).round(1))
```

**You should see** `[19.8 33.  26.4]`. There is no loop in your code. NumPy, the tool for arrays, does the calculation for every number.

**Careful:** a normal list behaves differently.

```python
print([18, 30, 24] * 2)
print(np.array([18, 30, 24]) * 2)
```

**You should see** `[18, 30, 24, 18, 30, 24]`, then `[36 60 48]`. A list is repeated. An array is multiplied.

## Shape: rows first, then columns

Three households buy bread and milk.

```python
quantities = np.array([
    [2, 1],
    [0, 3],
    [4, 2],
])
prices = np.array([3, 5])

print(quantities.shape, prices.shape)
```

**You should see** `(3, 2) (2,)`: three households and two goods, then two prices. **Say what each number means.** This one habit prevents most mistakes in this part.

## One problem, three ways

**Question:** how much does each household spend?

**Guess first.** Household 1 buys 2 breads at 3 dollars and 1 milk at 5 dollars.

**Way 1. By hand, with a loop.**

```python
for household in quantities:
    bread = household[0] * prices[0]
    milk = household[1] * prices[1]
    print(bread + milk)
```

**You should see** `11`, `15` and `22`. Counting starts at 0, so `[0]` is bread and `[1]` is milk.

**Way 2. Multiply, then add across.**

```python
cost = quantities * prices
print(cost)
print(cost.sum(axis=1))
```

**You should see** a table with the cost of each good, then `[11 15 22]`. `axis=1` adds across the columns, so you get one number for each row. `axis=0` adds down the rows and gives one number for each good.

**Way 3. Matrix multiplication.**

```python
print(quantities @ prices)
```

**You should see** `[11 15 22]` again. The sign `@` multiplies the matching numbers and adds them up, all in one step.

### Pattern card: `*` or `@`

```text
A * B     number by number, the shape stays
A @ B     multiply and add up, row by column
```

| Shapes | Result | Rule |
| --- | --- | --- |
| `(3, 2) @ (2,)` | `(3,)` | The **inner** numbers, 2 and 2, must be equal |
| `(3, 2) @ (2, 4)` | `(3, 4)` | The **outer** numbers give the new shape |
| `(3, 2) @ (3,)` | Error | 2 and 3 do not match |

<div data-econ-kit>
<fieldset class="quiz"><legend><code>quantities</code> has the shape (3, 2). Which list of numbers can you multiply it with, using <code>@</code>?</legend>
<div><label><input type="radio" name="shape"> A list of 3 numbers</label><p><b>Not quite.</b> The inner numbers would be 2 and 3. They must be equal.</p></div>
<div><label><input type="radio" name="shape"> A list of 2 numbers</label><p class="ok"><b>Yes.</b> One price for each good. The answer has 3 numbers, one for each household.</p></div>
<div><label><input type="radio" name="shape"> Any list</label><p><b>Not quite.</b> Then Python would not know which price belongs to which good.</p></div></fieldset>
</div>

## What is inside a regression?

In Lesson 2.3 four people with 12, 14, 16 and 18 years of education earned 15, 19, 23 and 27 dollars. The slope was 2 and the intercept was -9. You can now calculate this yourself.

First put the x values in a table with a column of ones for the intercept:

```python
years = np.array([12, 14, 16, 18])
wage = np.array([15, 19, 23, 27])

X = np.column_stack([np.ones(4), years])
print(X.shape)
print(X @ np.array([-9, 2]))
```

**You should see** `(4, 2)`, then `[15. 19. 23. 27.]`: exactly the four wages. So `X @ (intercept, slope)` gives the **predicted** wages.

A regression turns this around: it looks for the two numbers that bring the predictions as close as possible to the real wages. In your econometrics course you met the formula (X′X)⁻¹X′y. In Python:

```python
b = np.linalg.solve(X.T @ X, X.T @ wage)
print(b.round(2))
```

**You should see** `[-9.  2.]`. `X.T` turns rows into columns. `solve(A, c)` finds the b for which `A @ b` equals `c`.

*The next cell uses `education-wages.csv`, the survey file from Lesson 1.3.*

Now do it with the 246 people from Part 2:

```python
import pandas as pd

survey = pd.read_csv("education-wages.csv")
level = survey["education"].str.strip().str.lower()
years = {
    "secondary": 12,
    "college": 14,
    "university": 16,
    "postgraduate": 18,
}
survey["educ_years"] = level.map(years)

right_age = survey["age"].between(25, 55)
full_time = survey["hours_per_week"] >= 35
wage = survey["hourly_wage"]
reported = wage.notna() & (wage != -99)
sample = survey.loc[right_age & full_time & reported]

y = sample["hourly_wage"].to_numpy()
X = np.column_stack(
    [np.ones(len(sample)), sample["educ_years"]]
)
print(X.shape)
print(np.linalg.solve(X.T @ X, X.T @ y).round(2))
```

**You should see** `(246, 2)`, then `[-7.11  1.87]`. The slope is the 1.87 from Lesson 2.3. A regression is not a black box.

For real work, keep using `smf.ols`. It also gives you standard errors and handles difficult cases.

## Practise

**1. Fill in the blanks.** The price of milk rises to 6. How much does each household spend?

```text
new_prices = np.array([3, ___])
print(quantities ___ new_prices)
```

<details><summary>Solution 1</summary>

```python
new_prices = np.array([3, 6])
print(quantities @ new_prices)
```

You should see `[12 18 24]`.

</details>

**2. Change it.** Compare two shops at once: shop 1 asks 3 and 5, shop 2 asks 4 and 4. What will the shape of the answer be?

<details><summary>Solution 2</summary>

```python
shops = np.array([
    [3, 4],
    [5, 4],
])
print(quantities @ shops)
```

The shape is `(3, 2)`: three households, two shops. Each **column** of `shops` is one shop. Only household 2 should go to shop 2: it pays 12 instead of 15. Household 1 pays 11 or 12, household 3 pays 22 or 24.

</details>

**3. Write it yourself.** Calculate how many breads and how many milks are bought in total, without a loop.

<details><summary>Solution 3</summary>

```python
print(quantities.sum(axis=0))
```

You should see `[6 6]`.

</details>

## Common problems

**`ValueError: matmul: Input operand 1 has a mismatch`.** The inner numbers of the shapes differ. Print both shapes and write down what each number means. You may need to turn one array around with `.T`.

**`ValueError: operands could not be broadcast together`.** The same problem, but with `*`, `+` or `-`.

**The result has the wrong shape, without an error.** You used `*` where you needed `@`, or the wrong `axis`. Test with a table you can do by hand.

**A list does not calculate.** Turn it into an array with `np.array( )`.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Rows first, then columns. Say what each number means.
- `*` works number by number. `@` multiplies and adds up.
- Check a new calculation on two or three rows.
