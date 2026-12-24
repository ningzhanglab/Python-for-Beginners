# 1.1 What happens when I change one number?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** you can run one line of Python, in the browser or on your computer (Lesson 0).

## You will learn

- Store a value under a name and use it again.
- Show a result with `print`.
- Change a number and run the code again.

## Why it matters

Every analysis is a list of small instructions. If you can change one and explain why the result changed, you have already started to program.

## Give each number a name

Three people earn 18, 30 and 24 dollars an hour.

```python
wage_a = 18
wage_b = 30
wage_c = 24
```

**You should see** nothing. Python has stored three numbers and has not been asked to show anything.

The sign `=` means **store the right side under the name on the left**. It does not ask whether two things are equal. A name that holds a value is called a **variable**.

## Calculate the mean

**Guess first.** What is the mean of 18, 30 and 24?

```python
mean_wage = (wage_a + wage_b + wage_c) / 3
print(mean_wage)
```

**You should see** `24.0`. Python works out the right side, stores it as `mean_wage`, and `print` shows it.

| You write | It means |
| --- | --- |
| `+` `-` `*` `/` | Add, subtract, multiply, divide |
| `( )` around a sum | Do this part first |
| `print( )` | Show what is inside |

## Change one number

B gets a raise to 36.

```python
wage_b = 36
print(mean_wage)
```

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. What does this show?</legend>
<div><label><input type="radio" name="raise"> 26.0, the new mean</label><p><b>Not quite.</b> That is what most people expect. But no line has calculated the mean again.</p></div>
<div><label><input type="radio" name="raise"> 24.0, the old mean</label><p class="ok"><b>Yes.</b> Python keeps the stored result until you ask it to calculate again.</p></div>
<div><label><input type="radio" name="raise"> An error</label><p><b>Not quite.</b> Both names exist, so nothing is wrong with the code. That is why this is easy to miss.</p></div></fieldset>
</div>

**You should see** `24.0`, the old answer. Python runs one line at a time, from top to bottom. It calculated `mean_wage` earlier and does not go back by itself. Ask it to calculate again:

```python
mean_wage = (wage_a + wage_b + wage_c) / 3
print(mean_wage)
```

**You should see** `26.0`. Check by hand: (18 + 36 + 24) ÷ 3 = 26.

**What changed:**

| Name | Before | After the raise | After calculating again |
| --- | --- | --- | --- |
| `wage_b` | 30 | 36 | 36 |
| `mean_wage` | 24.0 | 24.0 | 26.0 |

## Numbers and text are different

```python
print(18 + 1)
print("18" + "1")
```

**You should see** `19`, then `181`. Quotes make something **text**. Python joins text and adds numbers. If you want to calculate, leave the quotes out.

## Practise

**1. Fill in the blank.** Show the total of the three wages. Replace `___`.

```text
total = wage_a + wage_b + ___
print(total)
```

<details><summary>Solution 1</summary>

```python
total = wage_a + wage_b + wage_c
print(total)
```

The total is `78`, because B now earns 36.

</details>

**2. Change it.** C now earns 30. Predict the new mean, then change the code and run it.

<details><summary>Solution 2</summary>

```python
wage_c = 30
mean_wage = (wage_a + wage_b + wage_c) / 3
print(mean_wage)
```

The mean is `28.0`. If you still see `26.0`, the line that calculates the mean has not been run again.

</details>

**3. Write it yourself.** Show the difference between the highest and the lowest wage.

<details><summary>Hint</summary>

`max(wage_a, wage_b, wage_c)` gives the highest. `min( )` works in the same way.

</details>

<details><summary>Solution 3</summary>

```python
highest = max(wage_a, wage_b, wage_c)
lowest = min(wage_a, wage_b, wage_c)
gap = highest - lowest
print(gap)
```

The gap is `18`: 36 − 18.

</details>

## Common problems

**You changed a number and the result stayed the same.** Only the cell you ran has changed. Run the cells below it too. When in doubt, restart and run everything from the top.

**`NameError: name 'wage_d' is not defined`.** Python does not know this name. Either it is spelled differently, or the cell that creates it has not been run. `Wage_a` and `wage_a` are two different names.

**`TypeError` when you add.** You may be mixing text and a number, as in `"18" + 1`. Remove the quotes.

**`SyntaxError: invalid character`.** The code contains a bracket, comma or quotation mark that is not a plain English one, such as `（` or `“`. This often happens after copying from Word or typing with a Chinese keyboard. Type that character again with an English keyboard.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- `=` stores a value under a name.
- Code runs from top to bottom. A stored result does not update itself.
- Quotes make text. No quotes for numbers you want to calculate with.
- An error does not break anything. Correct the line and run it again.
