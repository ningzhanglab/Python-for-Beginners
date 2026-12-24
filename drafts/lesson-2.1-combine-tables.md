# 2.1 Why did my table get longer?

*Draft for review. Not published. The first tables are made up. The country data are real historical data.*

**Before this page:** Part 1, or a pass on the [basic skills check](basic-skills-check.md).

## You will learn

- Join two tables on a column they share.
- Check that no rows were lost or added by mistake.
- Turn a long table into a wide one, and back.

## Why it matters

Your data will rarely come in one file. When you join two files, rows can silently double or disappear, and every result after that is wrong.

## Start with two small tables

```python
import pandas as pd

income = pd.DataFrame({
    "country": ["Japan", "Kenya", "Brazil"],
    "income": [31, 1, 9],
})
regions = pd.DataFrame({
    "country": ["Japan", "Kenya"],
    "region": ["Asia", "Africa"],
})
```

**Guess first.** The second table has no Brazil. What will happen to it?

```python
joined = income.merge(regions, on="country", how="left")
print(joined)
```

**You should see:**

| country | income | region |
| --- | --- | --- |
| Japan | 31 | Asia |
| Kenya | 1 | Africa |
| Brazil | 9 | NaN |

Brazil stays, with an empty region. Read the line piece by piece:

<div data-econ-kit>
<div class="work" data-walk><p class="lab">Select a piece to see what it does</p>
<div class="tokens"><button class="token" data-explain="The left table, your main one. You wrote it first.">income</button><button class="token" data-explain="Join it with this second table.">.merge(regions,</button></div>
<div class="tokens"><button class="token" data-explain="Match the rows that have the same country in both tables.">on="country",</button><button class="token" data-explain="Keep every row of the left table, also when it finds no match.">how="left")</button></div>
<p class="explain" aria-live="polite"></p></div>
</div>

### Pattern card: join two tables

```text
left.merge(right, on="key", how="left", validate="many_to_one")
```

| Blank | What you put there | Quotes? |
| --- | --- | --- |
| `left` | Your main table | No |
| `right` | The table with the extra information | No |
| `"key"` | The column that both tables share | Yes |
| `how` | `"left"` keeps all rows of the main table. `"inner"` keeps only matches | Yes |
| `validate` | What you expect about repeats. `"many_to_one"`: each key appears only once on the right | Yes |

## See the table grow

Now Japan is in the second table twice, by mistake.

```python
regions_bad = pd.DataFrame({
    "country": ["Japan", "Japan", "Kenya"],
    "region": ["Asia", "East Asia", "Africa"],
})
longer = income.merge(regions_bad, on="country", how="left")
print(len(income), len(longer))
```

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. <code>income</code> has 3 rows. What are the two numbers?</legend>
<div><label><input type="radio" name="grow"> 3 and 3</label><p><b>Not quite.</b> A left join keeps every row, but it can also add rows.</p></div>
<div><label><input type="radio" name="grow"> 3 and 4</label><p class="ok"><b>Yes.</b> pandas makes one row for each match. Japan has two matches, so it is now in the data twice.</p></div>
<div><label><input type="radio" name="grow"> 3 and an error</label><p><b>Not quite.</b> There is no error, and that is the danger. You have to ask for a check.</p></div></fieldset>
</div>

Run it to check. There is no error message.

Say what you expect, and pandas will check it:

```text
income.merge(
    regions_bad,
    on="country",
    how="left",
    validate="many_to_one",
)
```

**You should see** a `MergeError` whose message says that the keys are not unique in the right table. That error is good news: it stopped a silent mistake.

## Now use real countries

The table has 142 countries, every five years from 1952 to 2007.

```python
base = (
    "https://raw.githubusercontent.com/ningzhanglab/"
    "Python-for-Beginners/main/data/"
)
world = pd.read_csv(base + "gapminder.csv").drop(
    columns="region"
)
lookup = pd.read_csv(base + "country_regions.csv")

print(world.shape, lookup.shape)
```

The address is long, so it is written in two pieces. Python joins them into one text.

**You should see** `(1704, 5) (142, 2)`. The file already contains the region. `drop` removes it here so that you can practise adding it.

First ask: **what is one row?** In `world` it is one country **in one year**. In `lookup` it is one country. So many rows on the left match one row on the right.

```python
panel = world.merge(
    lookup, on="country", how="left", validate="many_to_one"
)

print(len(world), len(panel))
print(panel["region"].isna().sum())
```

**You should see** `1704 1704`, then `0`. No rows were added, and every country found its region.

## Long and wide tables

`panel` is **long**: each country has one row per year. That is what most regressions need. To compare years side by side, a **wide** table is easier to read.

```python
my_countries = panel["country"].isin(
    ["Brazil", "Japan", "Kenya"]
)
my_years = panel["year"].isin([1957, 2007])
three = panel.loc[my_countries & my_years]

wide = three.pivot(
    index="country", columns="year", values="life_exp"
)
print(wide.round(1))
```

**You should see:**

| country | 1957 | 2007 |
| --- | --- | --- |
| Brazil | 53.3 | 72.4 |
| Japan | 65.5 | 82.6 |
| Kenya | 44.7 | 54.1 |

`.isin([ ])` means "is one of these". In `pivot`, `index` becomes the rows, `columns` becomes the columns and `values` fills the table.

To go back to long:

```python
long = wide.reset_index().melt(
    id_vars="country", var_name="year", value_name="life_exp"
)
print(long.shape)
```

**You should see** `(6, 3)`: 3 countries times 2 years. `reset_index()` turns the country names back into a normal column. `id_vars` is the column that stays as it is. `var_name` and `value_name` are the names you give to the two new columns.

## Practise

**1. Fill in the blanks.** Make a wide table of `gdp_pc` for the same three countries.

```text
wide_gdp = three.pivot(index="country", columns=___, values=___)
print(wide_gdp.round(0))
```

<details><summary>Solution 1</summary>

```python
wide_gdp = three.pivot(
    index="country", columns="year", values="gdp_pc"
)
print(wide_gdp.round(0))
```

Japan rises from about 4318 to 31656.

</details>

**2. Change it.** Join `income` and `regions` again, but keep only the countries that are in **both** tables.

<details><summary>Solution 2</summary>

```python
both = income.merge(regions, on="country", how="inner")
print(both)
```

Brazil is gone. Use `"inner"` only when you want to lose such rows, and report how many you lost.

</details>

**3. Write it yourself.** Which countries in `income` have no match in `regions`? Add `indicator=True` to the left join. It makes a column called `_merge`.

<details><summary>Solution 3</summary>

```python
check = income.merge(
    regions, on="country", how="left", indicator=True
)
print(check.loc[check["_merge"] == "left_only", "country"])
```

You should see Brazil. `left_only` means "found only in the left table".

</details>

## Common problems

**The table has more rows after the join.** A key appears more than once on the right. Find it with `print(lookup.loc[lookup["country"].duplicated(keep=False)])`, and use `validate`.

**Many regions are missing.** The names are written differently, such as `Korea, Rep.` and `South Korea`, or have extra spaces. Use `indicator=True` to list them. Never correct names without checking that they are the same place.

**You see `region_x` and `region_y`.** Both tables have a column with that name. Drop one of them before the join.

**`KeyError` in a merge.** The key has different names. Use `left_on="country"` and `right_on="name"`.

**`ValueError: Index contains duplicate entries` in `pivot`.** The same country and year appear twice. Find out why before you delete or average anything.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I write it?](quick-patterns.md)*

## Remember

- First ask what one row is, in both tables.
- Compare `len( )` before and after, and count the missing values.
- Use `validate` every time. It costs one word.
