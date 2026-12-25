# 1.2 Which parts of a line can I change?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** you can store a value under a name and run a cell again (Lesson 1.1).

## You will learn

- See which parts of a line are fixed and which are yours to fill in.
- Know when a word needs quotes.
- Tell the three kinds of brackets apart.

## Why it matters

Beginners often understand what a line does but do not know what to type in their own version. You do not have to memorise lines. You need to see where the blanks are.

## One small table

Run this cell. It makes a table with three people. You will learn how to read a table from a file in the next lesson.

```python
import pandas as pd

people = pd.DataFrame({
    "name": ["A", "B", "C"],
    "full_time": ["yes", "no", "yes"],
    "wage": [18, 30, 24],
})
people
```

`import pandas as pd` loads **pandas**, the tool for tables, and gives it the short name `pd`. You run it once at the top of a notebook.

## Read a line from left to right

```python
print(people["wage"].mean())
```

**You should see** `24.0`. Inside `print( )`, read it from left to right:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="Take the table called people. You made up this name, so it has no quotes.">people</button><button class="token" data-explain="Take out its wage column. This name comes from the data, so it has quotes.">["wage"]</button><button class="token" data-explain="Calculate the mean. The round brackets make the tool do its work.">.mean()</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

The dot means "now do this with what you have so far".

## Three kinds of names

| Kind | Example | Quotes? | Can I change it? |
| --- | --- | --- | --- |
| A name you made up | `people` | No | Yes, but use the same name everywhere |
| A name or text inside the data | `"wage"`, `"yes"` | Yes | Only to something that is in the data |
| A name that belongs to Python or pandas | `mean`, `print` | No | Only to another tool that exists, such as `max` |

**Guess first.** You want the highest wage instead of the mean. Which part changes?

```python
print(people["wage"].max())
```

**You should see** `30`. Only the tool changed. The table and the column stayed the same.

## Three kinds of brackets

| Bracket | What it does | Example |
| --- | --- | --- |
| `( )` | Makes a tool do its work | `.mean()`, `print(24)` |
| `[ ]` | Takes something out, or makes a list | `people["wage"]`, `[18, 30, 24]` |
| `{ }` | Holds pairs, such as column name and values | `{"wage": [18, 30, 24]}` |

Every bracket you open must be closed.

## Pattern card: choose rows

New kinds of lines come with a card like this one.

```text
table.loc[ table["column"]  comparison  value ]
```

| Blank | What you put there | Quotes? | Example |
| --- | --- | --- | --- |
| `table` | The name of your table, both times | No | `people` |
| `"column"` | A column in the table, spelled exactly | Yes | `"wage"` |
| `comparison` | `>`, `<`, `>=`, `<=`, `==` (equal), `!=` (not equal) | No | `>` |
| `value` | A number or some text | Only for text | `20` or `"yes"` |

Everything else, `.loc` and the square brackets, you copy as it is.

```python
print(people.loc[people["wage"] > 20])
```

**You should see** B and C. Now compare with text, so the value needs quotes:

```python
print(people.loc[people["full_time"] == "yes"])
```

**You should see** A and C.

Now fill in the card yourself. Choose a piece or type it. A wrong try shows you what Python would say.

<div data-econ-kit>
<div class="play" data-fill data-tool="Python">
<div class="hd"><p class="kind">Fill in</p><b>Keep the people who earn at least 24</b></div>
<div class="bd"><table><thead><tr><th>name</th><th>full_time</th><th>wage</th></tr></thead><tbody><tr><td>A</td><td>yes</td><td>18</td></tr><tr><td>B</td><td>no</td><td>30</td></tr><tr><td>C</td><td>yes</td><td>24</td></tr></tbody></table>
<form autocomplete="off" class="needjs"><div class="fill"><span>people.loc[people[</span><label class="slot"><small>column</small><input type="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></label><span>]</span><label class="slot s"><small>sign</small><input type="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></label><label class="slot s"><small>value</small><input type="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></label><span>]</span></div><div class="chips"></div>
<div class="btns"><button class="btn main">Check</button><button type="button" class="btn quiet">Give me a hint</button><button type="button" class="btn" hidden>Next question</button></div></form><div class="fb" aria-live="polite"></div><p class="nojs">Answer: <code>people.loc[people["wage"] &gt;= 24]</code></p><script type="application/json">[{"task": "Keep the people who earn at least 24", "col": "wage", "op": ">=", "val": 24, "chips": [["\"wage\"", "wage", "\"full_time\"", "\"Wage\""], [">", ">=", "=>", "="], ["24", "\"24\"", "$24"]], "edge": "C earns exactly 24. Should C stay?", "hint": "“At least 24” includes 24 itself. The column name comes from the data, so it takes quotes. The number does not.", "yes": "C earns exactly 24, and “at least” includes 24."}, {"task": "Now keep the people who work full time", "col": "full_time", "op": "==", "val": "yes", "chips": [["\"full_time\"", "full_time", "\"wage\"", "\"full time\""], ["==", "=", "!=", ">"], ["\"yes\"", "yes", "\"Yes\""]], "edge": "Which sign means “is equal to”?", "hint": "Look at the values in the column `full_time`. They are text, so the value takes quotes too.", "yes": "The column name and the value are both text from the data, so both take quotes."}]</script></div>
</div>
</div>

## Practise

**1. Find the blanks.** Which parts of this line could you change to ask a different question?

```text
people.loc[people["wage"] < 25]
```

<details><summary>Solution 1</summary>

The table `people` (both times), the column `"wage"`, the comparison `<` and the value `25`. The rest is fixed.

</details>

**2. Fill in the blanks.** Show the people who do **not** work full time.

```text
print(people.loc[people[___] == ___])
```

<details><summary>Solution 2</summary>

```python
print(people.loc[people["full_time"] == "no"])
```

Both blanks need quotes: one is a column name, the other is text in the data. You should see only B.

</details>

**3. Write it yourself.** Turn this sentence into one line: *From people, take the wage column and show the lowest value.*

<details><summary>Solution 3</summary>

```python
print(people["wage"].min())
```

You should see `18`.

</details>

## Common problems

| You wrote | You see | What to do |
| --- | --- | --- |
| `people[wage]` | `NameError` | Put the column name in quotes |
| `people["Wage"]` | `KeyError` | Match the spelling and the capital letters |
| `people("wage")` | `TypeError` | Use square brackets to take out a column |
| `people["wage"] > "20"` | `TypeError` | Remove the quotes around the number |
| `people.loc[people["wage"] = 20]` | `SyntaxError` | Use `==` to compare |
| `people["wage"].mean(` | `SyntaxError` | Close the bracket |
| `people["wage"].mean` | No error, but no mean either | Add `()` so that the tool runs |

### If you do not know what to type

1. Find the pattern card and look at each blank.
2. Run `print(people.columns)` to see the exact column names.
3. Run `help(people["wage"].mean)` to see what a tool accepts. The first lines are usually enough.
4. Try your line on a table with three rows, where you know the answer.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- Most of a line is fixed. Only a few blanks are yours.
- Names you made up: no quotes. Names and text from the data: quotes. Numbers: no quotes.
- `( )` runs a tool, `[ ]` takes something out, `{ }` holds pairs.
