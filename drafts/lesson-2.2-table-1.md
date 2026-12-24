# 2.2 What belongs in Table 1?

*Draft for review. Not published. The survey is made up. The country data are real historical data.*

**Before this page:** you can clean and group data (Part 1).

## You will learn

- Show how you got from all rows to your sample.
- Describe a sample with a small table.
- Draw a scatter plot when some values are very large.

## Why it matters

The first table of a paper tells the reader who is in the data. If your sample changes between tables, nobody can compare your results.

## Step 1. Show how the sample was made

*This page uses `education-wages.csv`, the survey file from Lesson 1.3.*

**Question of the study:** what do full-time workers aged 25 to 55 earn?

```python
import pandas as pd

survey = pd.read_csv("education-wages.csv")
survey["wage"] = survey["hourly_wage"].mask(
    survey["hourly_wage"] == -99
)

employed = survey.loc[survey["employed"] == 1]
right_age = employed.loc[employed["age"].between(25, 55)]
full_time = right_age.loc[right_age["hours_per_week"] >= 35]
sample = full_time.loc[full_time["wage"].notna()].copy()

for name, table in [
    ("All people", survey),
    ("Employed", employed),
    ("Aged 25 to 55", right_age),
    ("At least 35 hours", full_time),
    ("Reported a wage", sample),
]:
    print(name, len(table))
```

**You should see:**

<div data-econ-kit>
<div class="bars flow"><span>All people</span><div class="bar1"><i style="--v:600"></i><b>600</b></div><span>Employed</span><div class="bar1"><i style="--v:492"></i><b>492</b></div><span>Aged 25 to 55</span><div class="bar1"><i style="--v:321"></i><b>321</b></div><span>At least 35 hours</span><div class="bar1"><i style="--v:267"></i><b>267</b></div><span>Reported a wage</span><div class="bar1"><i style="--v:246"></i><b>246</b></div></div>
</div>

The loop at the end takes one pair at a time: a `name` and a `table`. `.between(25, 55)` includes both ends. `.notna()` keeps the rows with a value.

The last step is different from the others. The first three follow from your question. The last one is forced on you, because 21 people did not answer. Always show it.

## Step 2. Describe the sample

**Years of education** is easier to describe than a word, so turn each level into a number:

```python
years = {
    "secondary": 12,
    "college": 14,
    "university": 16,
    "postgraduate": 18,
}
level = sample["education"].str.strip().str.lower()
sample["educ_years"] = level.map(years)
print(sample["educ_years"].isna().sum())
```

**You should see** `0`. `.map( )` looks up each word in the list of pairs. A word that is not in the list becomes missing, so always count.

```python
columns = ["wage", "educ_years", "age", "hours_per_week"]
table1 = sample[columns].agg(
    ["count", "mean", "std", "median", "min", "max"]
).T
print(table1.round(2))
```

**You should see:**

| | count | mean | std | median | min | max |
| --- | --- | --- | --- | --- | --- | --- |
| wage | 246 | 21.09 | 4.79 | 20.64 | 9.90 | 31.62 |
| educ_years | 246 | 15.09 | 2.10 | 16.00 | 12.00 | 18.00 |
| age | 246 | 39.57 | 9.19 | 39.00 | 25.00 | 55.00 |
| hours_per_week | 246 | 39.55 | 2.81 | 40.00 | 35.00 | 45.00 |

`.T` swaps rows and columns, so that each variable has its own row.

| Word | In plain words |
| --- | --- |
| `mean` | Add up and divide |
| `median` | The person in the middle: half are below, half above |
| `std` | The **standard deviation**: roughly how far people are from the mean |

Every row has the same `count`, 246. That is what you want: one sample for the whole study.

## Step 3. When mean and median disagree

Now look at real countries in 2007.

```python
base = (
    "https://raw.githubusercontent.com/ningzhanglab/"
    "Python-for-Beginners/main/data/"
)
world = pd.read_csv(base + "gapminder.csv")
in2007 = world.loc[world["year"] == 2007].copy()

print(
    round(in2007["gdp_pc"].mean()),
    round(in2007["gdp_pc"].median()),
)
```

**You should see** `11680 6124`. The mean is almost twice the median. A few rich countries pull the mean up: 95 of the 142 countries are below it. When the two are far apart, report both.

See how one value does this. **Move the slider** and watch the mean:

<div data-econ-kit>
<div class="work" id="sixth"><label class="lab" for="w6">Sixth person’s wage <output id="w6o">$20</output></label><input type="range" id="w6" min="0" max="60" value="20">
<svg viewBox="0 0 600 92" role="img" aria-label="Six wages on a line from 0 to 60 dollars, with the average marked"><line x1="20" y1="58" x2="580" y2="58" stroke="#c5ced6"/><g fill="#8a9baa"><circle cx="169.3" cy="58" r="6"/><circle cx="188" cy="58" r="6"/><circle cx="206.7" cy="58" r="6"/><circle cx="225.3" cy="58" r="6"/><circle cx="244" cy="58" r="6"/></g><circle id="w6d" cx="206.7" cy="58" r="8" fill="#15202b" style="stroke:var(--soft)" stroke-width="2"/><g id="w6m" transform="translate(206.7 0)"><line y1="24" y2="70" stroke="#17558f" stroke-width="2"/><text y="16" text-anchor="middle" id="w6t">average $20.00</text></g><text x="20" y="86">$0</text><text x="580" y="86" text-anchor="end">$60</text></svg></div>
<p>Five people earn between $16 and $24. If the sixth earns <span class="live" id="w6a">$20</span>, the average of all six is <span class="live" id="w6b">$20.00</span>. (Six made-up wages.)</p>
</div>

The mean follows the sixth person. The median hardly moves: it always stays between 19 and 21 dollars, because it only asks who is in the middle.

## Step 4. Draw the relationship

```python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.scatter(in2007["gdp_pc"], in2007["life_exp"])
ax.set_xlabel("GDP per person")
ax.set_ylabel("Life expectancy (years)")
plt.show()
```

**You should see** most points squeezed together on the left. Now add one line, `ax.set_xscale("log")`:

```python
fig, ax = plt.subplots()
ax.scatter(in2007["gdp_pc"], in2007["life_exp"], alpha=0.6)
ax.set_xscale("log")
ax.set_xlabel("GDP per person (log scale)")
ax.set_ylabel("Life expectancy (years)")
ax.set_title("142 countries, 2007")
plt.show()
```

**You should see** a cloud that rises from left to right. On a **log scale**, equal distances mean equal **multiples**: from 1,000 to 10,000 is as far as from 10,000 to 100,000. The data did not change, only the way they are drawn. Always say so on the axis. `alpha=0.6` makes the dots a little transparent.

**A caption you can write:** *Life expectancy and GDP per person in 142 countries, 2007. Each dot is one country, whatever its population. Horizontal axis on a log scale. Source: Gapminder.*

## Practise

**1. Fill in the blanks.** Describe wages for each education level, in the final sample.

```text
print(
    sample.groupby(___)["wage"].agg(
        ["count", "mean", ___]
    ).round(2)
)
```

<details><summary>Solution 1</summary>

```python
print(
    sample.groupby("educ_years")["wage"].agg(
        ["count", "mean", "median"]
    ).round(2)
)
```

The four means are 15.56, 18.87, 22.67 and 26.70.

</details>

**2. Change it.** Compare mean and median GDP per person for 1957. Is the gap as large, compared with the median?

<details><summary>Solution 2</summary>

```python
in1957 = world.loc[world["year"] == 1957]
print(
    round(in1957["gdp_pc"].mean()),
    round(in1957["gdp_pc"].median()),
)
```

You should see `4299 2173`. The mean is again about twice the median.

</details>

**3. Write it yourself.** Draw a scatter plot of `age` and `wage` in the final sample. Write a caption that names the sample, the units and what one dot is.

<details><summary>Solution 3</summary>

```python
fig, ax = plt.subplots()
ax.scatter(sample["age"], sample["wage"], alpha=0.6)
ax.set_xlabel("Age (years)")
ax.set_ylabel("Hourly wage (dollars)")
plt.show()
```

One good caption: "Hourly wage and age of 246 full-time workers aged 25 to 55 who reported a wage. Each dot is one person. Made-up survey."

</details>

## Common problems

**Each variable has a different count.** Some rows miss one value and other rows miss another. Decide on one sample first, then describe it.

**`.map( )` gives missing values.** A word is spelled differently from your list. Clean the text first and run `print(sample["education"].unique())`.

**The mean looks strange.** Look at `min` and `max`. A code such as `-99` or `9999` may still be there.

**Some points vanish on a log scale.** Zero and negative values cannot be shown. Count them and say so.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- Show each step from all rows to your sample, and how many you lost.
- One sample for the whole study.
- When mean and median are far apart, report both.
- A caption says who, when, which unit and what one dot is.
