# 3.2 Which price makes supply equal demand?

*Draft for review. Not published. The market on this page is made up.*

**Before this page:** you can write a function (Lesson 1.6) and calculate with an array (Lesson 3.1).

## You will learn

- Turn "two things are equal" into "a gap is zero".
- Write your own method to find the zero.
- Use it to see who pays a tax.

## Why it matters

In class, supply and demand are straight lines, so you can solve them by hand. Change one line into a curve and the formula is gone. The computer does not need a formula. It needs a clear question and a way to search.

## Warm up by hand

Demand is 100 − 2p. Supply is 20 + 2p. Set them equal: 80 = 4p, so p = **20**.

Now write the same thing as a **gap**: demand minus supply.

```python
def gap_line(p):
    return (100 - 2 * p) - (20 + 2 * p)

print(gap_line(10), gap_line(20), gap_line(30))
```

**You should see** `40 0 -40`.

| Price | Gap | Meaning |
| --- | --- | --- |
| 10 | 40 | Too cheap: people want more than there is |
| 20 | 0 | **Equilibrium** |
| 30 | -40 | Too expensive: goods are left over |

The answer is where the gap goes from plus to minus. Look for it yourself:

<div data-econ-kit>
<div class="play" data-slide>
<div class="hd"><p class="kind">Move one number</p><b>Which price closes the gap?</b></div>
<div class="bd"><div class="needjs"><div class="read"><span>Price</span><b></b><span class="r">Gap</span><b></b></div><input type="range" min="0" max="40" value="8" aria-label="Price"><div class="chart"></div><div class="tell"><span class="ghost" aria-hidden="true"></span><span></span></div><p class="goal" aria-live="polite"><b>Your goal:</b> find the price where the rust-colored gap disappears.</p></div><p class="nojs">Demand falls and supply rises as the price goes up. They meet at a price of 20, where both are 60.</p><script type="application/json">{"x": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40], "top": 100, "xt": [0, 10, 20, 30, 40], "yt": [0, 50, 100], "xlabel": "Price", "ylabel": "Quantity", "alt": "Demand falls and supply rises as the price goes up. They meet at a price of 20, where both are 60.", "goal": {"at": 20, "near": 0, "text": "find the price where the rust-colored gap disappears.", "done": "At 20, people want exactly what is there: 60. You tried prices until the gap was zero. The computer will do the same."}, "lines": [{"name": "Demand", "y": [100, 98, 96, 94, 92, 90, 88, 86, 84, 82, 80, 78, 76, 74, 72, 70, 68, 66, 64, 62, 60, 58, 56, 54, 52, 50, 48, 46, 44, 42, 40, 38, 36, 34, 32, 30, 28, 26, 24, 22, 20], "color": "#15202b", "dot": true, "at": [12, 85]}, {"name": "Supply", "y": [20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76, 78, 80, 82, 84, 86, 88, 90, 92, 94, 96, 98, 100], "color": "#17558f", "dot": true, "at": [1, 10]}], "a": ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40"], "b": ["80", "76", "72", "68", "64", "60", "56", "52", "48", "44", "40", "36", "32", "28", "24", "20", "16", "12", "8", "4", "0", "−4", "−8", "−12", "−16", "−20", "−24", "−28", "−32", "−36", "−40", "−44", "−48", "−52", "−56", "−60", "−64", "−68", "−72", "−76", "−80"], "say": ["People want 100, there are 20. Too cheap.", "People want 98, there are 22. Too cheap.", "People want 96, there are 24. Too cheap.", "People want 94, there are 26. Too cheap.", "People want 92, there are 28. Too cheap.", "People want 90, there are 30. Too cheap.", "People want 88, there are 32. Too cheap.", "People want 86, there are 34. Too cheap.", "People want 84, there are 36. Too cheap.", "People want 82, there are 38. Too cheap.", "People want 80, there are 40. Too cheap.", "People want 78, there are 42. Too cheap.", "People want 76, there are 44. Too cheap.", "People want 74, there are 46. Too cheap.", "People want 72, there are 48. Too cheap.", "People want 70, there are 50. Too cheap.", "People want 68, there are 52. Too cheap.", "People want 66, there are 54. Too cheap.", "People want 64, there are 56. Too cheap.", "People want 62, there are 58. Too cheap.", "People want 60, there are 60. The gap is zero.", "People want 58, there are 62. Too expensive.", "People want 56, there are 64. Too expensive.", "People want 54, there are 66. Too expensive.", "People want 52, there are 68. Too expensive.", "People want 50, there are 70. Too expensive.", "People want 48, there are 72. Too expensive.", "People want 46, there are 74. Too expensive.", "People want 44, there are 76. Too expensive.", "People want 42, there are 78. Too expensive.", "People want 40, there are 80. Too expensive.", "People want 38, there are 82. Too expensive.", "People want 36, there are 84. Too expensive.", "People want 34, there are 86. Too expensive.", "People want 32, there are 88. Too expensive.", "People want 30, there are 90. Too expensive.", "People want 28, there are 92. Too expensive.", "People want 26, there are 94. Too expensive.", "People want 24, there are 96. Too expensive.", "People want 22, there are 98. Too expensive.", "People want 20, there are 100. Too expensive."]}</script></div>
</div>
</div>

## Now a market you cannot solve by hand

Demand falls quickly at first and then more slowly: 100·e^(−0.1p). Supply is still 20 + 2p.

```python
import numpy as np

def demand(p):
    return 100 * np.exp(-0.1 * p)

def supply(p):
    return 20 + 2 * p

def gap(p):
    return demand(p) - supply(p)
```

Always draw it first:

```python
import matplotlib.pyplot as plt

prices = np.linspace(0, 30, 200)
fig, ax = plt.subplots()
ax.plot(prices, demand(prices), label="Demand")
ax.plot(prices, supply(prices), label="Supply")
ax.set_xlabel("Price")
ax.set_ylabel("Quantity")
ax.legend()
plt.show()
```

`np.linspace(0, 30, 200)` makes 200 evenly spaced numbers from 0 to 30. **Note:** the price is on the horizontal axis here, not on the vertical axis as in most economics books.

**Guess first.** Where do the lines cross?

## Way 1. Try many prices

```python
tries = np.arange(0, 30.5, 0.5)
best = np.abs(gap(tries)).argmin()
print(tries[best], gap(tries[best]).round(2))
```

`np.arange(0, 30.5, 0.5)` makes 0, 0.5, 1, … up to 30. `np.abs` drops the minus sign, and `.argmin()` gives the **position** of the smallest number.

**You should see** `9.5 -0.33`. The answer is near 9.5, but the gap is not zero. Smaller steps would help, at the cost of more tries.

## Way 2. Cut the range in half

Think of guessing a number between 0 and 30 when someone says "higher" or "lower". You would start in the middle.

**Plan in words:**

1. Start with a low price where the gap is positive and a high price where it is negative.
2. Try the middle.
3. If the gap there is positive, the answer is higher. Move the low end up. Otherwise move the high end down.
4. Repeat until the range is tiny.

```python
def bisect(f, low, high, tolerance=0.000001):
    crosses = f(low) > 0 and f(high) < 0
    assert crosses, "The answer is not between low and high"
    rounds = 0
    while high - low > tolerance:
        middle = (low + high) / 2
        if f(middle) > 0:
            low = middle
        else:
            high = middle
        rounds = rounds + 1
    return (low + high) / 2, rounds
```

`while` repeats as long as the condition is true. The **tolerance** says how small is small enough.

First test it on the market you know:

```python
print(bisect(gap_line, 0, 50))
```

**You should see** `(19.999999925494194, 26)`: a price of 20, apart from a tiny difference that the tolerance allows, and 26 rounds. Now the new market:

```python
price, rounds = bisect(gap, 0, 30)
print(round(price, 4), rounds)
print(
    round(float(demand(price)), 2),
    round(float(supply(price)), 2),
)
```

**You should see** `9.4446 25`, then `38.89 38.89`. After only 25 rounds we know the price to about six decimals. Demand equals supply, so the answer passes the test.

This works because each round halves the range: 30, 15, 7.5, 3.75 and so on.

### Pattern card: solve an equation

```text
1. Write the equation as   left side - right side
2. Draw it, and find where it crosses zero
3. Search between one point on each side
4. Put the answer back into the equation
```

## Way 3. Use a ready-made tool

```python
from scipy.optimize import brentq

print(round(brentq(gap, 0, 30), 4))
```

**You should see** `9.4446`. `brentq` needs the same things as your own function: a gap, a low end and a high end. From now on you can use it, because you know what it does.

## Who pays a tax?

Sellers must pay a tax of **3** for each unit. If buyers pay p, sellers keep p − 3.

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. What happens to the price that buyers pay?</legend>
<div><label><input type="radio" name="tax"> It rises by 3</label><p><b>Not quite.</b> Only if buyers did not react to the price at all. Here they buy less when it rises.</p></div>
<div><label><input type="radio" name="tax"> It rises by less than 3</label><p class="ok"><b>Yes.</b> Buyers and sellers share the tax. The next lines show how.</p></div>
<div><label><input type="radio" name="tax"> It does not change, because sellers pay the tax</label><p><b>Not quite.</b> Sellers hand over the money, but they supply less at the old price. So the price rises.</p></div></fieldset>
</div>

```python
def buyer_price(tax):
    def gap_tax(p):
        return demand(p) - supply(p - tax)
    return brentq(gap_tax, 0, 40)

p_new = buyer_price(3)
print(
    round(p_new, 2),
    round(p_new - 3, 2),
    round(float(demand(p_new)), 2),
)
```

The function inside the function is the gap for **this** tax.

**You should see** `10.5 7.5 35.0`.

| | Before | After | Change |
| --- | --- | --- | --- |
| Buyers pay | 9.44 | 10.50 | +1.05 |
| Sellers keep | 9.44 | 7.50 | -1.95 |
| Quantity | 38.89 | 35.00 | -3.89 |

The changes are calculated before rounding, so the last digit can differ by one.

The law says that sellers pay the tax. In fact they carry about two thirds of it, and buyers carry about one third. Near this price, buyers react more strongly to a price change than sellers do. **Whoever reacts less carries more of the tax.**

## Practise

**1. Fill in the blanks.** What is the equilibrium price if supply is 30 + 2p?

```text
def gap_new(p):
    return demand(p) - (___ + 2 * p)

print(round(brentq(___, 0, 30), 2))
```

<details><summary>Solution 1</summary>

```python
def gap_new(p):
    return demand(p) - (30 + 2 * p)

print(round(brentq(gap_new, 0, 30), 2))
```

You should see `7.84`. More supply at every price means a lower price.

</details>

**2. Change it.** Sellers now react hardly at all: supply is 38 + 0.1p. Who will carry most of a tax of 3? Guess, then calculate.

<details><summary>Solution 2</summary>

```python
def stiff_supply(p):
    return 38 + 0.1 * p

before = brentq(lambda p: demand(p) - stiff_supply(p), 0, 40)
after = brentq(lambda p: demand(p) - stiff_supply(p - 3), 0, 40)
print(
    round(before, 2),
    round(after, 2),
    round(after - before, 2),
)
```

You should see `9.43 9.51 0.08`. Buyers pay almost nothing extra, so sellers carry nearly the whole tax. `lambda p: ...` is a short way to write a small function without a name.

</details>

**3. Write it yourself.** Draw the price that buyers pay for taxes from 0 to 10.

<details><summary>Solution 3</summary>

```python
taxes = np.arange(0, 11)
paid = []
for tax in taxes:
    paid.append(buyer_price(tax))

fig, ax = plt.subplots()
ax.plot(taxes, paid)
ax.set_xlabel("Tax per unit")
ax.set_ylabel("Price that buyers pay")
plt.show()
print(round(paid[0], 2), round(paid[-1], 2))
```

You should see `9.44 13.27`. The line rises, but by much less than the tax.

</details>

## Common problems

**`ValueError: f(a) and f(b) must have different signs`.** The answer is not between your two ends, or the gap touches zero twice. Draw the gap and choose one point on each side.

**The answer makes no sense, such as a negative price.** An equation can have more than one solution. Draw a wider range and keep the one that makes sense in economics.

**The loop never stops.** The range does not get smaller. Check that every round moves one of the two ends. Press the stop button to end the cell.

**You cannot tell if the answer is right.** Put it back into the equation: `gap(price)` must be very close to zero.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Rewrite "equal" as "the gap is zero".
- Draw, search, put back.
- Test your method on a problem you can solve by hand.
