# Which standard error should I use?

*Draft for review. Not published. The experiment uses made-up data. The country data are real historical data.*

**You have** a regression, and must choose between ordinary, robust and clustered standard errors.

## Quick answer

Ask two questions about your data, **before** you look at the results:

1. **Do several rows belong together?** The same person in many years, pupils in one school, people in one village.
2. **Was the thing you study given to whole groups?** A law for a state, a method for a school.

| Your answers | Use |
| --- | --- |
| No to both | Robust: `cov_type="HC1"` |
| Yes to one or both | Clustered, by that group |
| Yes, but there are few groups, or few that were treated | Clustered, and read [Few groups](#few-groups) first |

Ordinary standard errors are rarely the best choice for real data. When all goes well, robust ones are almost the same.

## Common cases

| Data | Cluster by | Why |
| --- | --- | --- |
| A survey of separate people | none, use robust | Each row is a separate person |
| Countries, every year | country | A country this year is like itself last year |
| Pupils, method given to whole schools | school | All pupils in a school get it together |
| Workers in many years, law by state | state | The law changes for a whole state at once |
| An experiment that draws lots for each person, one row per person | none, use robust | The draw was made for each person |

<div data-econ-kit>
<fieldset class="quiz"><legend>You study the wages of 3,000 workers over many years. Each of 48 states sets its own minimum wage. By what do you cluster?</legend>
<div><label><input type="radio" name="state"> By worker, because each worker appears many times</label><p><b>Not quite.</b> This is true, but not enough. All workers in a state get the same minimum wage together.</p></div>
<div><label><input type="radio" name="state"> By state</label><p class="ok"><b>Yes.</b> The minimum wage changes for a whole state at once. This also covers the repeated workers, as long as they stay in one state.</p></div>
<div><label><input type="radio" name="state"> Not at all, because 3,000 workers are many</label><p><b>Not quite.</b> The number of rows does not matter here. There are only 48 separate minimum wages.</p></div></fieldset>
</div>

If two levels are possible, such as person and state, the level at which the **treatment** was given is usually the one to use.

## See what goes wrong

Take data in which a school programme has **no effect at all**. A good method should still find "an effect" in about 5 of 100 samples, by bad luck. That is what a 5 percent test means.

```python
import numpy as np
import pandas as pd
import statsmodels.formula.api as smf

rng = np.random.default_rng(42)

def one_sample(schools, treated, pupils=25):
    school = np.repeat(np.arange(schools), pupils)
    in_programme = rng.permutation(np.arange(schools) < treated)
    programme = in_programme.astype(int)[school]
    school_quality = rng.normal(size=schools)[school]
    score = school_quality + rng.normal(size=schools * pupils)
    return pd.DataFrame(
        {
            "school": school,
            "programme": programme,
            "score": score,
        }
    )

def false_alarms(schools, treated, rounds=500):
    found = {"ordinary": 0, "robust": 0, "clustered": 0}
    for i in range(rounds):
        data = one_sample(schools, treated)
        model = smf.ols("score ~ programme", data=data)
        results = {
            "ordinary": model.fit(),
            "robust": model.fit(cov_type="HC1"),
            "clustered": model.fit(
                cov_type="cluster",
                cov_kwds={"groups": data["school"]},
                use_t=True,
            ),
        }
        for name, result in results.items():
            if result.pvalues["programme"] < 0.05:
                found[name] = found[name] + 1
    return {
        name: round(100 * n / rounds)
        for name, n in found.items()
    }

print(false_alarms(schools=40, treated=20))
```

Of 40 schools, 20 get the programme, by chance. Pupils in one school share its quality, so they are alike.

**You should see**, in 100 samples without any effect:

| Standard error | "Effects" found |
| --- | --- |
| Ordinary | 56 |
| Robust | 57 |
| Clustered by school | 5 |

The programme does nothing, but with the wrong choice you would "find" an effect in more than half of the samples. **Robust does not help here.** It repairs uneven spread, not rows that belong together.

## Few groups

Clustered standard errors need many groups, **on both sides**: with and without the programme. Try 40 schools again, but now only 2 get it:

```python
print(false_alarms(schools=40, treated=2))
```

**You should see** `30` for clustered. The same 40 schools, and now many false alarms. Two schools tell you very little about what a programme does.

With 20,000 samples each, false alarms for clustered standard errors look like this. A good number is 5.

| Schools | With the programme | False alarms in 100 |
| --- | --- | --- |
| 40 | 20 | 5 |
| 40 | 4 | 14 |
| 40 | 2 | 30 |
| 20 | 10 | 6 |
| 6 | 3 | 8 |
| 6 | 1 | 35 |

These schools are all the same size. Very unequal sizes can make it worse. The numbers use `use_t=True`; without it they are higher, for example 15 instead of 8 for 6 schools with 3 in the programme.

So there is no single safe number. Many researchers become careful below about 40 or 50 groups. If you have few groups, or few treated ones:

- say how many there are, on both sides,
- use `use_t=True`,
- look up the **wild cluster bootstrap** or **randomization inference**, or ask someone with experience. With only one or two treated groups, no method can do much,
- do not go back to ordinary standard errors because they look better.

## Common questions

**Which one is larger?** Clustered ones are often larger, but not always. Size is not a reason to choose.

**Does the coefficient change?** No. Only the standard error, the interval and the p-value.

**I have country fixed effects. Do I still cluster?** Usually yes. Fixed effects remove what is constant in a country. The rows can still be alike in other ways, for example during a long crisis.

**Can I cluster by two things at once?** Yes, for example by country and by year. Both then need enough groups. In the country data of Lesson 2.5 there are only 12 years, which is few.

**Should I try all three and pick one?** No. Decide from how the data were made. You may show another choice as a check, but say which one is your main result.

## What to write in the paper

> Standard errors, in brackets, are clustered by country (142 countries).

Name the kind, the group and the number of groups.

**More:** [Lesson 2.5](lesson-2.5-standard-errors.md) · [How do I write this regression?](quick-regression.md) · [Why is my result different from Stata?](topic-stata-differences.md)
