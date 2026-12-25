# Can you work with a table you have not seen? · Basic skills check

*Draft for review. Not published.*

Use this page in two ways:

- **You have finished Part 1:** see whether you can now work on your own.
- **You already know some Python:** if you can do all six tasks, skip Part 1.

This is not an exam. Nothing is graded or recorded.

**Rules for a fair check:** start from an empty notebook. You may look things up in this tutorial, for example in [How do I write it?](quick-patterns.md) and [What does this message mean?](common-problems.md) Do not ask an AI assistant to write the code on your first try. Open a solution only after your own attempt.

*All people and numbers are made up.*

## The table

Eight households report their rent. The codebook says:

| Column | Meaning |
| --- | --- |
| `household` | Household number |
| `city` | Lives in a city: `yes` or `no` |
| `members` | Number of people |
| `income` | Monthly income |
| `rent` | Monthly rent; `-1` means "not reported" |

Run this cell once to create the file. It shows `167`, the number of characters written. You can ignore that number.

```python
from pathlib import Path

Path("homes.csv").write_text(
    "household,city,members,income,rent\n"
    "1,yes,1,2400,900\n"
    "2,yes,2,3600,1200\n"
    "3,yes,4,4000,-1\n"
    "4,yes,3,3000,1050\n"
    "5,no,1,1800,600\n"
    "6,no,3,2600,750\n"
    "7,no,2,2000,-1\n"
    "8,no,4,3200,810\n",
    encoding="utf-8",
)
```

## Warm up

Put a small program together before you write your own. You do not have to type anything.

<div data-econ-kit>
<div class="play" data-build data-tool="Python">
<div class="hd"><p class="kind">Build</p><b>Print the mean income of the households in a city</b><p>Four lines, in the right order. One line below is a trap.</p></div>
<div class="bd"><ol class="slots needjs"></ol><p class="poolh needjs"></p><ul class="pool needjs"></ul><div class="btns needjs"><button type="button" class="btn main">Check</button><button type="button" class="btn quiet">Show the plan</button><button type="button" class="btn quiet">Start again</button></div><div class="fb" aria-live="polite"></div><pre class="nojs">import pandas as pd
homes = pd.read_csv("homes.csv")
in_city = homes.loc[homes["city"] == "yes"]
print(in_city["income"].mean())</pre><script type="application/json">{"message": "NameError: name '{name}' is not defined", "first": "What does Python need before anything else?", "done": "Right. This program prints:", "start": ["C", "E", "A", "D", "B"], "plan": ["Get the tools", "Read the file", "Keep the households in a city", "Calculate and show the mean"], "prints": "3250.0", "yes": "Each line uses something that a line above it made.", "lines": {"A": {"code": "import pandas as pd", "makes": "pd"}, "B": {"code": "homes = pd.read_csv(\"homes.csv\")", "needs": "pd", "makes": "homes"}, "C": {"code": "print(in_city[\"income\"].mean())", "needs": "in_city"}, "D": {"code": "in_city = homes.loc[homes[\"city\"] == \"yes\"]", "needs": "homes", "makes": "in_city"}, "E": {"code": "in_city = homes.loc[homes[\"city\"] == \"Yes\"]", "needs": "homes", "makes": "in_city", "flaw": "It prints `nan`. The file says `yes` in small letters, so `\"Yes\"` keeps nobody, and there is nothing to average."}}}</script></div>
</div>
</div>

## Task 1. Read before you run

Write down what each `print` line will show. Then run the cell.

```python
import pandas as pd

homes = pd.read_csv("homes.csv")
print(homes.shape)
print(homes["rent"].min())
```

<details><summary>Solution 1</summary>

`(8, 5)` means eight rows and five columns. The smallest rent is `-1`. That is not a real rent. It is the code for "not reported", and you must deal with it before you calculate anything.

</details>

## Task 2. Get the right mean

Report the mean rent of city and non-city households. For each group, also show how many households reported a rent.

<details><summary>Hint</summary>

Make a new column in which `-1` becomes missing. Then group by `city`.

</details>

<details><summary>Solution 2</summary>

```python
homes["rent_clean"] = homes["rent"].mask(homes["rent"] == -1)
result = homes.groupby("city")["rent_clean"].agg(
    ["size", "count", "mean"]
)
print(result)
```

| `city` | Households (`size`) | Reported a rent (`count`) | Mean rent |
| --- | --- | --- | --- |
| no | 4 | 3 | 720 |
| yes | 4 | 3 | 1050 |

Did you get 539.75 and 787.25? Then `-1` was counted as a real rent.

</details>

## Task 3. Change the question

Repeat Task 2 for households with **two or more members**. Before you run it, say whether each mean will go up or down, and why.

<details><summary>Solution 3</summary>

```python
larger = homes.loc[homes["members"] >= 2]
result_larger = larger.groupby("city")["rent_clean"].agg(
    ["size", "count", "mean"]
)
print(result_larger)
```

Both means go up: 780 outside cities and 1125 in cities. The two single-person households paid the lowest rent in their groups, and they are now left out. Each mean now rests on only two reported rents.

</details>

## Task 4. Write it once, use it three times

Write a function `count_above(limit)` that returns how many households reported a rent **above** `limit`. Use a loop to call it for 700, 900 and 1100. If the count is below 3, also print `too few to report`.

<details><summary>Hint</summary>

You need `def`, `return`, `for` and `if`. `(homes["rent_clean"] > limit).sum()` counts the rows that meet the condition.

</details>

<details><summary>Solution 4</summary>

```python
def count_above(limit):
    return int((homes["rent_clean"] > limit).sum())

for limit in [700, 900, 1100]:
    count = count_above(limit)
    if count < 3:
        print(limit, count, "too few to report")
    else:
        print(limit, count)
```

The counts are 5, 2 and 1. The last two are too few to report. The household that pays exactly 900 is not above 900. Your code can look different and still be right.

</details>

## Task 5. Repair two pieces of code

**A.** This code stops with an error. Find the cause and correct it.

```python
homes.groupby("City")["rent_clean"].mean()
```

**B.** This code should count households that pay less than 800. It runs and prints `4`. Why is that wrong?

```python
print(len(homes.loc[homes["rent"] < 800]))
```

<details><summary>Solution 5</summary>

**A.** The last line says `KeyError: 'City'`. The column is called `city`, with a small letter.

**B.** Two of the four "households" are the `-1` codes. Use the cleaned column:

```python
print(len(homes.loc[homes["rent_clean"] < 800]))
```

The answer is `2`: the rents 600 and 750. Version B is more dangerous than version A, because no error warns you.

</details>

## Task 6. Run it again and say what you found

Restart Python and run your notebook from the top. Then write one or two sentences that answer Task 2. Include the numbers and how many households they rest on.

<details><summary>Solution 6</summary>

Every cell should run in order without help. To let a deliberate error such as 5A pass, correct it first.

One good answer: "Among households that reported a rent, the mean was 1050 in cities (3 of 4 households) and 720 elsewhere (3 of 4). These are eight made-up households, so the difference says nothing about real rents."

</details>

## How did it go?

Tick a task if you solved it **before** opening its solution. A hint is fine.

| Task | Shows that you can | If you got stuck, go back to |
| --- | --- | --- |
| 1 | Read code | Lessons 1.2 and 1.3. Read a line of code, read a table |
| 2 | Handle missing values and compare groups | Lessons 1.4 and 1.5 |
| 3 | Change working code | Lesson 1.5. Groups and charts |
| 4 | Write a short loop and function | Lesson 1.6. Conditions, loops and functions |
| 5 | Repair code and spot a wrong result | Lesson 1.7. Errors and checks |
| 6 | Run a whole notebook | Lesson 1.1. Run your first code |

- **All six:** you have the basics. Go on to [your own data](#now-use-your-own-data), then to Part 2. You can also look up any single page: its first lines say what you need to know before it.
- **Four or five:** return to the lessons for the tasks you missed, then try the second table.
- **Three or fewer:** work through Part 1 again. That is what this page is for.

## Try again with a second table

Do this on another day, without looking at your first answers. Seven workers report their travel time in minutes. Here `-9` means "not reported". The cell shows `135`, again the number of characters.

```python
from pathlib import Path

Path("commute.csv").write_text(
    "worker,sector,age,minutes\n"
    "1,public,25,30\n"
    "2,public,41,-9\n"
    "3,public,52,50\n"
    "4,private,33,20\n"
    "5,private,47,45\n"
    "6,private,29,-9\n"
    "7,private,61,25\n",
    encoding="utf-8",
)
```

1. Report the mean travel time in each sector, with the number of workers who reported one.
2. Repeat it for workers aged 40 or over.
3. Write a function and a loop that count workers who travel more than 25 and more than 40 minutes.
4. Someone counts four workers who travel less than 30 minutes. What went wrong, and what is the right number?

<details><summary>Solutions for the second table</summary>

```python
import pandas as pd

workers = pd.read_csv("commute.csv")
workers["minutes_clean"] = workers["minutes"].mask(
    workers["minutes"] == -9
)
print(
    workers.groupby("sector")["minutes_clean"].agg(
        ["size", "count", "mean"]
    )
)

older = workers.loc[workers["age"] >= 40]
print(
    older.groupby("sector")["minutes_clean"].agg(
        ["size", "count", "mean"]
    )
)

def count_longer(limit):
    return int((workers["minutes_clean"] > limit).sum())

for limit in [25, 40]:
    print(limit, count_longer(limit))

print(len(workers.loc[workers["minutes_clean"] < 30]))
```

1. Public: 40 minutes (2 of 3 workers). Private: 30 minutes (3 of 4).
2. Public: 50 minutes (1 of 2). Private: 35 minutes (2 of 2). One worker is far too few for a conclusion.
3. More than 25 minutes: 3 workers. More than 40 minutes: 2 workers.
4. The two `-9` codes were counted as short trips. The right number is 2.

</details>

## Now use your own data

The goal of this tutorial is not to finish it. The goal is your own first result. Take a table of your own, or a public one, and write down:

1. **One question** that the table can answer, in one sentence.
2. **What one row is:** one person, one country, or one country in one year?
3. **How missing values are written.** Where does the codebook say so?
4. **Who stays in** and who leaves, with the number of rows after each step.

Then make three things: one small table, one chart, and one sentence with the numbers and how many rows they rest on.

Your file does not open, or looks wrong? See [How do I read my own data?](topic-own-data.md)

Never change the original file. Do not upload private or restricted data to an online service.

*Optional: [How do I ask AI for Python code?](ai-1-ask-for-code.md) You now know enough to check what it gives you.*
