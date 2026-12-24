# 1.6 How do I avoid writing the same code three times?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** you can choose rows, clean a column and compare groups (Lessons 1.3 to 1.5).

## You will learn

- Let the code decide with `if`.
- Repeat a step with `for`.
- Give a few lines a name with `def`, and use them again.

## Why it matters

Copying a line and changing one number works twice. By the tenth time you will miss one. Write the step once, and there is only one place to check and correct.

## Decide: `if`

```python
count = 7

if count < 10:
    print("Too few to report")
else:
    print("Enough to report")
```

**You should see** `Too few to report`.

**Guess first.** You change `count` to 10. What will you see?

It is `Enough to report`. The question is "is 10 smaller than 10?", and the answer is no. So the part after `else` runs. Use `<=` if ten should count as too few.

Change the number and run it to check.

Two signs matter:

- The **colon** `:` says "here comes the part that belongs to this line".
- The **indent**, four spaces, shows which lines belong to it.

## Repeat: `for`

```python
for wage in [18, 30, 24]:
    print(wage * 40)
```

**You should see** `720`, `1200` and `960`.

**What happened:**

| Round | `wage` is | Shown |
| --- | --- | --- |
| 1 | 18 | 720 |
| 2 | 30 | 1200 |
| 3 | 24 | 960 |

In words: *for each wage in this list, show the wage times 40.* You choose the name `wage`. It holds one item at a time.

### Keep the results

`print` only shows a number. To use the results later, collect them in a list:

```python
weekly = []
for wage in [18, 30, 24]:
    weekly.append(wage * 40)

print(weekly)
```

**You should see** `[720, 1200, 960]`. The empty list is made **before** the loop. Each round adds one item. Watch it grow:

<div data-econ-kit>
<div class="play" data-watch>
<div class="hd"><p class="kind">Watch</p><b>What does the loop remember?</b></div>
<div class="bd"><div class="duo wide"><div class="codeb"><button type="button">weekly = []</button><button type="button">for wage in [18, 30, 24]:</button><button type="button">    weekly.append(wage * 40)</button><button type="button">print(weekly)</button></div>
<ol class="stack"><li data-line="0"><p><code>weekly</code> is an empty list. <code>wage</code> does not exist yet.</p><div class="list"><span>18</span><span>30</span><span>24</span></div><div class="vars"><div><small>wage</small><b>–</b></div><div class="hot"><small>weekly</small><b><code>[]</code></b></div></div></li>
<li data-line="1"><p>Round 1: the loop puts 18 into <code>wage</code>.</p><div class="list"><span class="now">18</span><span>30</span><span>24</span></div><div class="vars"><div class="hot"><small>wage</small><b>18</b></div><div><small>weekly</small><b><code>[]</code></b></div></div></li>
<li data-line="2"><p>18 × 40 = 720. Python adds it to the end of <code>weekly</code>.</p><div class="list"><span class="now">18</span><span>30</span><span>24</span></div><div class="vars"><div><small>wage</small><b>18</b></div><div class="hot"><small>weekly</small><b><code>[720]</code></b></div></div></li>
<li data-line="1"><p>Round 2: the loop puts 30 into <code>wage</code>.</p><div class="list"><span class="done">18</span><span class="now">30</span><span>24</span></div><div class="vars"><div class="hot"><small>wage</small><b>30</b></div><div><small>weekly</small><b><code>[720]</code></b></div></div></li>
<li data-line="2"><p>30 × 40 = 1200. Python adds it to the end of <code>weekly</code>.</p><div class="list"><span class="done">18</span><span class="now">30</span><span>24</span></div><div class="vars"><div><small>wage</small><b>30</b></div><div class="hot"><small>weekly</small><b><code>[720, 1200]</code></b></div></div></li>
<li data-line="1"><p>Round 3: the loop puts 24 into <code>wage</code>.</p><div class="list"><span class="done">18</span><span class="done">30</span><span class="now">24</span></div><div class="vars"><div class="hot"><small>wage</small><b>24</b></div><div><small>weekly</small><b><code>[720, 1200]</code></b></div></div></li>
<li data-line="2"><p>24 × 40 = 960. Python adds it to the end of <code>weekly</code>.</p><div class="list"><span class="done">18</span><span class="done">30</span><span class="now">24</span></div><div class="vars"><div><small>wage</small><b>24</b></div><div class="hot"><small>weekly</small><b><code>[720, 1200, 960]</code></b></div></div></li>
<li data-line="3"><p>The list is used up, so the loop ends. This line is not indented: it runs once.</p><div class="list"><span class="done">18</span><span class="done">30</span><span class="done">24</span></div><div class="vars"><div><small>wage</small><b>24</b></div><div><small>weekly</small><b><code>[720, 1200, 960]</code></b></div></div><span class="out">[720, 1200, 960]</span></li></ol></div>
<p class="sr" aria-live="polite"></p><div class="btns needjs"><button type="button" class="btn">Back</button><button type="button" class="btn main">Run the next line</button><div class="dots" aria-hidden="true"></div></div></div>
</div>
</div>

## Give it a name: `def`

```python
def weekly_pay(wage, hours):
    return wage * hours

print(weekly_pay(18, 40))
print(weekly_pay(24, 20))
```

**You should see** `720` and `480`. A **function** is a small machine: you put something in and get something back. Its first line has four parts:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="“Here comes a function.” Copy it as it is.">def</button><button class="token" data-explain="The name. You choose it, and it should say what the function does.">weekly_pay</button><button class="token" data-explain="What goes in. You choose these names too, and use them in the lines below.">(wage, hours)</button><button class="token" data-explain="“The lines that belong to it follow.” They start with four spaces.">:</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

### Pattern card: write a function

```text
def name(inputs):
    return result
```

| Blank | What you put there |
| --- | --- |
| `name` | A name that says what it does |
| `inputs` | What it needs, separated by commas |
| `result` | What it gives back |

Running the `def` lines only **stores** the function. It does its work when you call it: `weekly_pay(18, 40)`.

## Put them together

How many workers earn more than 20 dollars an hour? More than 25? More than 30?

**Plan in words:**

1. Write a function that counts the workers above one limit.
2. Check it on three people.
3. Use a loop to call it for three limits.
4. If the count is small, say so.

```python
import pandas as pd

def count_above(wages, limit):
    return int((wages > limit).sum())

test = pd.Series([18, 30, 24])
print(count_above(test, 20))
```

**You should see** `2`: 30 and 24. A **Series** is one column on its own. `wages > limit` gives a yes or no for each person, and `.sum()` counts the yes answers. `int( )` turns the result into a plain whole number.

*The next cell uses `education-wages.csv`, the survey file from Lesson 1.3.*

Now use the survey:

```python
survey = pd.read_csv("education-wages.csv")
workers = survey.loc[survey["employed"] == 1].copy()
workers["wage_clean"] = workers["hourly_wage"].mask(
    workers["hourly_wage"] == -99
)

for limit in [20, 25, 30]:
    count = count_above(workers["wage_clean"], limit)
    if count < 20:
        print(limit, count, "few people, be careful")
    else:
        print(limit, count)
```

**You should see:**

```text
20 252
25 96
30 17 few people, be careful
```

The limit of 20 people is only an example. Your data provider or your field may have its own rule.

## When you do not need a loop

pandas already works on a whole column. This is enough:

```python
pay = workers["wage_clean"] * workers["hours_per_week"]
workers["weekly_pay"] = pay
```

Use a loop when you repeat a whole **step**, such as for several limits, years or files.

## Practise

**1. Fill in the blanks.** Show the yearly pay for each weekly pay, with 52 weeks.

```text
for week in [720, 1200, 960]___
    print(week * ___)
```

<details><summary>Solution 1</summary>

```python
for week in [720, 1200, 960]:
    print(week * 52)
```

You should see `37440`, `62400` and `49920`. The first blank is the colon.

</details>

**2. Change it.** Write `count_below(wages, limit)`. Check it on `test` with the limit 20 before you use the survey.

<details><summary>Solution 2</summary>

```python
def count_below(wages, limit):
    return int((wages < limit).sum())

print(count_below(test, 20))
print(count_below(workers["wage_clean"], 20))
```

You should see `1` for the test and `195` for the survey. With the 252 above 20 that makes 447, but 448 people reported a wage. One person earns exactly 20, which is neither above nor below. Use `<=` or `>=` when the limit itself should count.

</details>

**3. Write it yourself.** Write a function `gap(wages)` that gives back the highest wage minus the lowest. What should it give for `test`?

<details><summary>Solution 3</summary>

```python
def gap(wages):
    return wages.max() - wages.min()

print(gap(test))
print(round(gap(workers["wage_clean"]), 2))
```

You should see `12` for the test and `23.56` for the survey.

</details>

## Common problems

**`SyntaxError: expected ':'`.** The line that starts with `if`, `else`, `for` or `def` must end with a colon.

**`IndentationError`.** The lines that belong to it must start with four spaces, all the same.

**The function gives `None`.** It calculated something but did not give it back. Add `return`. `print` inside a function shows a value but does not hand it over.

**Only the last result is left.** Each round replaced the one before. Make an empty list before the loop and use `.append( )`.

**`IndexError: list index out of range`.** Counting starts at 0. A list of three has the positions 0, 1 and 2. The last item is `[-1]`.

**Nothing happens after `def`.** You stored the function but did not call it. Write its name with round brackets and the inputs.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- `if` decides, `for` repeats, `def` gives a step a name.
- The colon opens a block. The indent shows what is in it.
- Test a function on three numbers before you use it on real data.
