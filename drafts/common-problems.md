# What does this message mean? · Common problems

*Draft for review. Not published.*

**An error does not break anything.** Your data are safe, and you can correct the line and run it again.

Start here:

- **You see an error message:** read its **last line**, then use [By message](#by-message).
- **There is no error, but the result is strange:** go to [No error, but something is wrong](#no-error-but-something-is-wrong).
- **Python does not start, or a package is missing:** see [Python will not install or start](topic-installation-errors.md).

## Five steps that solve most problems

1. Read the **last line** of the message.
2. Find **your own line**. An arrow points at it.
3. Print what goes into that line: the table, its `.columns` or its `.shape`.
4. Change **one** thing and run it again.
5. Still wrong? Restart and run everything from the top.

## By message

### NameError: name '...' is not defined

Python does not know this word.

| Check | Do this |
| --- | --- |
| Is it a column name or text? | Put it in quotes: `people["wage"]` |
| Is it spelled as before? | `Wage` and `wage` are different names |
| Did you run the cell that makes it? | Run all cells from the top |
| Is it `pd`, `np` or `plt`? | Run the line that starts with `import` |

→ Lessons 1.1 and 1.2

### KeyError: '...'

There is no column or label with this name.

| Check | Do this |
| --- | --- |
| Spelling and capital letters | Run `print(people.columns)` and copy the name |
| Two columns at once | Use two pairs of brackets: `people[["name", "wage"]]` |
| A column you made yourself | Run the cell that makes it |
| Two tables in `merge` | The shared column must exist in both |

→ Lessons 1.2 and 1.3

### SyntaxError

Python cannot read the line, so nothing has run yet.

| The message says | Do this |
| --- | --- |
| `'(' was never closed` | Add the closing bracket |
| `expected ':'` | End the `if`, `for` or `def` line with a colon |
| `invalid character` | Retype the bracket, comma or quote with an English keyboard |
| `Maybe you meant '=='` | Use `==` to compare and `=` to store |
| `unterminated string literal` | Add the closing quote |
| `invalid syntax` | Look for a missing comma or bracket, also in the line **above** |

→ Lessons 1.1, 1.2 and 1.6

### IndentationError

The spaces at the start of a line are wrong. Lines that belong to `if`, `for` or `def` start with four spaces, all the same. Other lines start with none. → Lesson 1.6

### TypeError

The right idea, but the wrong kind of thing.

| The message says | Do this |
| --- | --- |
| `can only concatenate str` | You are adding text and a number. Remove the quotes from the number |
| `Invalid comparison between dtype=... and str` | You are comparing numbers with text. Write `20`, not `"20"` |
| `'DataFrame' object is not callable` | Use square brackets for a column: `people["wage"]` |
| `Cannot perform reduction 'mean'` or `Could not convert` | The column is text. See [Numbers are treated as text](#numbers-are-treated-as-text) |
| `'NoneType'` | A function gave nothing back. Add `return` |
| `missing 1 required positional argument` | You called a function without one of its inputs |

→ Lessons 1.1, 1.2 and 1.6

### ValueError

The kind is right, but the value does not fit.

| The message says | Do this |
| --- | --- |
| `The truth value of a Series is ambiguous` | Use `&` instead of `and`, and put each condition in round brackets |
| `Index contains duplicate entries` | The same key appears twice. Find it before you use `pivot` |
| `The weights and list don't have the same length` | The model dropped rows with missing values. Remove them yourself first |
| `mismatch in its core dimension`, `could not be broadcast` | Shapes do not fit. Print both `.shape` |
| `f(a) and f(b) must have different signs` | The answer is not between your two ends. Draw the function |

→ Lessons 1.3, 2.1, 2.5, 3.1 and 3.2

### Other messages

| Last line | Means | Do this | Lesson |
| --- | --- | --- | --- |
| `FileNotFoundError` | The file is not where Python looks | Put it next to the notebook and check the exact name | 1.3 |
| `UnicodeDecodeError` | The file uses another set of characters | For Chinese text, try `encoding="gb18030"` | [Your own data](topic-own-data.md) |
| `ModuleNotFoundError` | The package is not in this Python | Choose the right kernel | [Installation](topic-installation-errors.md) |
| `AttributeError: ... has no attribute` | This tool does not exist here, or is misspelled | Check the spelling, for example `.mean()` and not `.average()` | 1.2 |
| `IndexError` | The position does not exist | Counting starts at 0. The last item is `[-1]` | 1.6 |
| `AssertionError` | A check you wrote has failed | Good: look at the data before you go on | 1.7 |
| `MergeError` | A key appears more than once | Find the repeated key in the second table | 2.1 |
| `PatsyError` | A name in the formula is wrong | Compare it with `.columns` | 2.3 |
| `HTTPError`, `URLError` | A file could not be read from the internet | Check the connection, or download it in the browser | 1.3 |

### Warnings

A warning is not an error. The code went on, but read it.

| Warning | Means | Lesson |
| --- | --- | --- |
| `ChainedAssignmentError`, `SettingWithCopyWarning` | Your change was probably not stored. Use one `.loc[rows, column]` | 1.4 |
| `RuntimeWarning: divide by zero` or `invalid value` | You took the logarithm of zero or a negative number | 3.3 |
| `SingularMatrixWarning` | Two variables in the regression say the same thing | 2.6 |

## No error, but something is wrong

These are more dangerous, because nothing warns you.

### The mean is far too low or too high

Look at `.min()` and `.max()`. A code such as `-99` or `9999` may be counted as a real value. Turn it into a missing value first. Do not replace it with 0. → Lesson 1.4

### The table did not change

Most tools give a new result and leave the old table alone. Store it: `people = people.sort_values("wage")`. → Lesson 1.4

### The result is still the old one

You changed a cell but did not run it, or did not run the cells after it. Restart and run everything from the top. → Lesson 1.1

### It worked yesterday but not today

Your notebook used something you have since deleted, or cells that ran in another order. Restart, run from the top and correct the first cell that fails. → Lesson 1.7

### Numbers are treated as text

Run `print(people.dtypes)`. `str` or `object` usually means text. Look for the reason: a comma as in `1,200`, a word such as `unknown`, or a space. For commas, read the file with `thousands=","`. → [Your own data](topic-own-data.md)

### One group appears twice

`"College"`, `"college "` and `"college"` are three different texts. Clean them with `.str.strip().str.lower()`. → Lesson 1.5

### Missing values cannot be found

`== None` and `== float("nan")` never find them. Use `.isna()`. → Lesson 1.4

### Nothing is shown

- A line that stores something shows nothing. Add `print( )`.
- You see `<bound method ...>`: the brackets are missing. Write `.mean()`.
- A function that prints `None`: add `return`.

→ Lessons 1.2 and 1.6

### Only the last result of a loop is left

Each round replaced the one before. Make an empty list before the loop and use `.append( )`. → Lesson 1.6

### There are more rows after joining two tables

A key appears more than once in the second table. Use `validate="many_to_one"`. → Lesson 2.1

### There are fewer people in the regression than in the table

Rows with a missing value were dropped. Compare `result.nobs` with `len(table)`, and report how many. → Lesson 2.3

### A variable in the regression disappeared, or has a strange number

It never changes inside a group, so the fixed effects already contain it. → [Why did my variable disappear?](topic-variable-disappears.md)

### The result differs from Stata

Compare in this order: number of rows, coefficient, standard error. The first difference tells you where to look. → [Why is my result different from Stata?](topic-stata-differences.md)

### Random numbers differ each time

Set a seed once, before the loop: `rng = np.random.default_rng(42)`. → Lesson 2.4

### The code never stops

Press the stop button. Print something in each round to see whether it gets closer to the end, and add a limit on the number of rounds. → [Why does my calculation never settle?](topic-not-converging.md)

## Nothing helped?

Make the problem smaller. Copy the failing line into a new notebook, with a table of three rows that you type yourself.

- **It works there:** the problem is in your data. Look at the values.
- **It still fails:** you now have a short example that another person can understand quickly.

When you ask for help, give four things: what you wanted, the code, the last line of the message, and what you have tried. Leave out private data.
