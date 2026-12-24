# 3.4 When can I stop calculating?

*Draft for review. Not published. All numbers are made up.*

**Before this page:** Lessons 3.2 and 3.3.

## You will learn

- Repeat a rule until nothing changes any more.
- Write a stopping rule, and a limit in case it never stops.
- Recognise when repeating does not work, and one way to repair it.

## Why it matters

Many models in economics are solved by repeating: start with a guess, improve it, and go on until it stays the same. The models in Part 4 all work this way.

## A model you know

In the **Solow model**, a country saves part of what it produces and loses part of its capital each year. For each worker:

capital next year = saving + capital that is left

= 0.3 × k^0.33 + 0.9 × k

The country saves 30 percent of its output k^0.33, and 10 percent of its capital wears out.

```python
def next_capital(k):
    return 0.3 * k ** 0.33 + 0.9 * k

k = 1
for year in range(1, 4):
    k = next_capital(k)
    print(year, round(k, 3))
```

`**` means "to the power of".

**You should see** `1.2`, `1.399` and `1.594`. Capital grows, but by a little less each year.

<div data-econ-kit>
<fieldset class="quiz"><legend>Guess first. Will capital grow forever?</legend>
<div><label><input type="radio" name="solow"> Yes, because the country saves every year</label><p><b>Not quite.</b> It saves every year, but more capital also means that more wears out.</p></div>
<div><label><input type="radio" name="solow"> Yes, but more and more slowly</label><p><b>Not quite.</b> It does slow down. But it slows down so much that it never passes a certain level.</p></div>
<div><label><input type="radio" name="solow"> No, it comes closer and closer to one level</label><p class="ok"><b>Yes.</b> At that level, saving only replaces what wears out.</p></div></fieldset>
</div>

## Way 1. Repeat many times and look

```python
import matplotlib.pyplot as plt

path = [1]
for year in range(150):
    path.append(next_capital(path[-1]))

fig, ax = plt.subplots()
ax.plot(path)
ax.set_xlabel("Year")
ax.set_ylabel("Capital per worker")
plt.show()
print(
    round(path[50], 2),
    round(path[100], 2),
    round(path[150], 2),
)
```

`path[-1]` is the last number in the list.

**You should see** a line that rises quickly and then becomes flat, at about 5.15. The three numbers are `4.99 5.15 5.15`. A point where nothing changes any more is called a **steady state**, or a **fixed point**.

## Way 2. Let the code decide when to stop

**Plan in words:**

1. Start with a guess.
2. Use the rule to get a new value.
3. If old and new are almost equal, stop.
4. If this takes too many rounds, stop too, and say so.

```python
def repeat(rule, start, tolerance=0.000001, max_rounds=1000):
    old = start
    for rounds in range(1, max_rounds + 1):
        new = rule(old)
        if abs(new - old) < tolerance:
            return new, rounds
        old = new
    raise RuntimeError(
        "No stable value after " + str(max_rounds) + " rounds"
    )

steady, rounds = repeat(next_capital, 1)
print(round(steady, 4), rounds)
```

`raise` stops the code with an error message that you write yourself. It is better to get an error than a wrong number.

**You should see** `5.1537 186`.

### Pattern card: repeat until stable

| Part | What you decide |
| --- | --- |
| `rule` | How to get from the old value to the new one |
| `start` | The first guess |
| `tolerance` | How small a change counts as "no change" |
| `max_rounds` | When to give up |

## Way 3. Check with another method

At the steady state, saving is exactly equal to the capital that wears out. That is a gap of zero, as in Lesson 3.2:

```python
from scipy.optimize import brentq

level = brentq(lambda k: 0.3 * k ** 0.33 - 0.1 * k, 0.1, 50)
print(round(level, 4))
print(round((0.3 / 0.1) ** (1 / (1 - 0.33)), 4))
```

**You should see** `5.1537` twice. The second line is the formula from the textbook.

## A small change does not mean you have arrived

**Guess first.** What happens if you stop earlier, with a tolerance of 0.01?

```python
early, rounds = repeat(next_capital, 1, tolerance=0.01)
print(round(early, 2), rounds)
```

**You should see** `5.02 53`. The last step was smaller than 0.01, but the answer is still 0.13 away from 5.15. When each step is only a little smaller than the one before, many small steps are still to come.

<div data-econ-kit>
<div class="play" data-slide>
<div class="hd"><p class="kind">Move one number</p><b>When are you really close?</b></div>
<div class="bd"><div class="needjs"><div class="read"><span>Rounds</span><b></b><span class="r">Still to go</span><b></b></div><input type="range" min="0" max="100" value="53" aria-label="Rounds"><div class="chart"></div><div class="tell"><span class="ghost" aria-hidden="true"></span><span></span></div><p class="goal" aria-live="polite"><b>Your goal:</b> find the first round that is less than 0.05 away from the end value.</p></div><p class="nojs">Capital per worker rises quickly at first, then levels off at 5.15. It takes 68 rounds to come closer than 0.05.</p><script type="application/json">{"x": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100], "top": 6, "xt": [0, 25, 50, 75, 100], "yt": [0, 2, 4, 6], "xlabel": "Rounds", "ylabel": "Capital per worker", "alt": "Capital per worker rises quickly at first, then levels off at 5.15. It takes 68 rounds to come closer than 0.05.", "goal": {"at": 68, "near": 2, "text": "find the first round that is less than 0.05 away from the end value.", "done": "The first one is round 68. The step there is only 0.003, yet 0.047 is still missing."}, "lines": [{"name": "End value: 5.15", "y": [5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537, 5.1537], "color": "#586572", "dash": "5 5", "at": [2, 5.4]}, {"y": [1.0, 1.2, 1.3986, 1.5939, 1.7844, 1.9691, 2.1474, 2.3187, 2.4828, 2.6395, 2.7888, 2.9308, 3.0655, 3.1931, 3.3138, 3.4279, 3.5356, 3.6372, 3.7328, 3.8229, 3.9076, 3.9872, 4.062, 4.1323, 4.1982, 4.26, 4.318, 4.3723, 4.4232, 4.4709, 4.5156, 4.5574, 4.5966, 4.6332, 4.6674, 4.6995, 4.7295, 4.7575, 4.7837, 4.8082, 4.831, 4.8524, 4.8724, 4.8911, 4.9085, 4.9248, 4.9401, 4.9543, 4.9675, 4.9799, 4.9915, 5.0023, 5.0124, 5.0218, 5.0306, 5.0389, 5.0465, 5.0537, 5.0604, 5.0666, 5.0724, 5.0779, 5.0829, 5.0877, 5.0921, 5.0962, 5.1, 5.1036, 5.107, 5.1101, 5.113, 5.1158, 5.1183, 5.1207, 5.1229, 5.1249, 5.1269, 5.1287, 5.1303, 5.1319, 5.1334, 5.1347, 5.136, 5.1372, 5.1383, 5.1393, 5.1403, 5.1412, 5.142, 5.1428, 5.1435, 5.1442, 5.1449, 5.1455, 5.146, 5.1465, 5.147, 5.1475, 5.1479, 5.1483, 5.1486], "color": "#17558f", "grow": true, "dot": true}], "a": ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "100"], "b": ["4.154", "3.954", "3.755", "3.560", "3.369", "3.185", "3.006", "2.835", "2.671", "2.514", "2.365", "2.223", "2.088", "1.961", "1.840", "1.726", "1.618", "1.517", "1.421", "1.331", "1.246", "1.167", "1.092", "1.021", "0.956", "0.894", "0.836", "0.781", "0.730", "0.683", "0.638", "0.596", "0.557", "0.521", "0.486", "0.454", "0.424", "0.396", "0.370", "0.346", "0.323", "0.301", "0.281", "0.263", "0.245", "0.229", "0.214", "0.199", "0.186", "0.174", "0.162", "0.151", "0.141", "0.132", "0.123", "0.115", "0.107", "0.100", "0.093", "0.087", "0.081", "0.076", "0.071", "0.066", "0.062", "0.058", "0.054", "0.050", "0.047", "0.044", "0.041", "0.038", "0.035", "0.033", "0.031", "0.029", "0.027", "0.025", "0.023", "0.022", "0.020", "0.019", "0.018", "0.017", "0.015", "0.014", "0.013", "0.013", "0.012", "0.011", "0.010", "0.009", "0.009", "0.008", "0.008", "0.007", "0.007", "0.006", "0.006", "0.005", "0.005"], "say": ["This is the start. Nothing has been repeated yet.", "Capital is 1.20. The last round added 0.200.", "Capital is 1.40. The last round added 0.199.", "Capital is 1.59. The last round added 0.195.", "Capital is 1.78. The last round added 0.191.", "Capital is 1.97. The last round added 0.185.", "Capital is 2.15. The last round added 0.178.", "Capital is 2.32. The last round added 0.171.", "Capital is 2.48. The last round added 0.164.", "Capital is 2.64. The last round added 0.157.", "Capital is 2.79. The last round added 0.149.", "Capital is 2.93. The last round added 0.142.", "Capital is 3.07. The last round added 0.135.", "Capital is 3.19. The last round added 0.128.", "Capital is 3.31. The last round added 0.121.", "Capital is 3.43. The last round added 0.114.", "Capital is 3.54. The last round added 0.108.", "Capital is 3.64. The last round added 0.102.", "Capital is 3.73. The last round added 0.096.", "Capital is 3.82. The last round added 0.090.", "Capital is 3.91. The last round added 0.085.", "Capital is 3.99. The last round added 0.080.", "Capital is 4.06. The last round added 0.075.", "Capital is 4.13. The last round added 0.070.", "Capital is 4.20. The last round added 0.066.", "Capital is 4.26. The last round added 0.062.", "Capital is 4.32. The last round added 0.058.", "Capital is 4.37. The last round added 0.054.", "Capital is 4.42. The last round added 0.051.", "Capital is 4.47. The last round added 0.048.", "Capital is 4.52. The last round added 0.045.", "Capital is 4.56. The last round added 0.042.", "Capital is 4.60. The last round added 0.039.", "Capital is 4.63. The last round added 0.037.", "Capital is 4.67. The last round added 0.034.", "Capital is 4.70. The last round added 0.032.", "Capital is 4.73. The last round added 0.030.", "Capital is 4.76. The last round added 0.028.", "Capital is 4.78. The last round added 0.026.", "Capital is 4.81. The last round added 0.024.", "Capital is 4.83. The last round added 0.023.", "Capital is 4.85. The last round added 0.021.", "Capital is 4.87. The last round added 0.020.", "Capital is 4.89. The last round added 0.019.", "Capital is 4.91. The last round added 0.017.", "Capital is 4.92. The last round added 0.016.", "Capital is 4.94. The last round added 0.015.", "Capital is 4.95. The last round added 0.014.", "Capital is 4.97. The last round added 0.013.", "Capital is 4.98. The last round added 0.012.", "Capital is 4.99. The last round added 0.012.", "Capital is 5.00. The last round added 0.011.", "Capital is 5.01. The last round added 0.010.", "Capital is 5.02. The last round added 0.009.", "Capital is 5.03. The last round added 0.009.", "Capital is 5.04. The last round added 0.008.", "Capital is 5.05. The last round added 0.008.", "Capital is 5.05. The last round added 0.007.", "Capital is 5.06. The last round added 0.007.", "Capital is 5.07. The last round added 0.006.", "Capital is 5.07. The last round added 0.006.", "Capital is 5.08. The last round added 0.005.", "Capital is 5.08. The last round added 0.005.", "Capital is 5.09. The last round added 0.005.", "Capital is 5.09. The last round added 0.004.", "Capital is 5.10. The last round added 0.004.", "Capital is 5.10. The last round added 0.004.", "Capital is 5.10. The last round added 0.004.", "Capital is 5.11. The last round added 0.003.", "Capital is 5.11. The last round added 0.003.", "Capital is 5.11. The last round added 0.003.", "Capital is 5.12. The last round added 0.003.", "Capital is 5.12. The last round added 0.003.", "Capital is 5.12. The last round added 0.002.", "Capital is 5.12. The last round added 0.002.", "Capital is 5.12. The last round added 0.002.", "Capital is 5.13. The last round added 0.002.", "Capital is 5.13. The last round added 0.002.", "Capital is 5.13. The last round added 0.002.", "Capital is 5.13. The last round added 0.002.", "Capital is 5.13. The last round added 0.001.", "Capital is 5.13. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.14. The last round added 0.001.", "Capital is 5.15. The last round added 0.001.", "Capital is 5.15. The last round added 0.001.", "Capital is 5.15. The last round added 0.001.", "Capital is 5.15. The last round added 0.000.", "Capital is 5.15. The last round added 0.000.", "Capital is 5.15. The last round added 0.000.", "Capital is 5.15. The last round added 0.000.", "Capital is 5.15. The last round added 0.000."]}</script></div>
</div>
</div>

So make the tolerance ten times smaller and see whether the answer moves. If it does, you stopped too early.

## Repeating does not always work

Farmers decide how much to plant by looking at **last year's** price. A high price last year means a large harvest, and so a low price now.

- Demand this year: 100 − 2 × price
- Supply this year: 20 + 1.5 × **last year's** price

Setting them equal gives this year's price:

```python
def calm_market(last_price):
    return (100 - 20 - 1.5 * last_price) / 2

price = 10
for year in range(6):
    price = calm_market(price)
    print(round(price, 1), end="  ")
```

`end="  "` keeps the numbers on one line.

**You should see** `32.5  15.6  28.3  18.8  25.9  20.6`. The price jumps up and down, but each jump is smaller. It moves towards 22.86.

Now farmers react more strongly: 2.5 instead of 1.5.

```python
def wild_market(last_price):
    return (100 - 20 - 2.5 * last_price) / 2

price = 10
for year in range(6):
    price = wild_market(price)
    print(round(price, 1), end="  ")
```

**You should see** `27.5  5.6  33.0  -1.2  41.5  -11.9`. The jumps get **larger**. After a few years the price is negative, which makes no sense. An equilibrium does exist, at 17.78, but this rule runs away from it.

## Take smaller steps

If you only want to **find** the equilibrium, do not jump all the way. Go half way between the old and the new price:

```python
def half_step(last_price):
    return 0.5 * last_price + 0.5 * wild_market(last_price)

answer, rounds = repeat(half_step, 10)
print(round(answer, 2), rounds)
```

**You should see** `17.78 9`. The rule now stops at the equilibrium. This trick is called **damping**. It helps you to solve the model. It does not say that real farmers behave this way.

## Practise

**1. Fill in the blanks.** Start the Solow model with a capital of 10 instead of 1. Do you reach the same place?

```text
from_above, rounds = repeat(next_capital, ___)
print(round(___, 4), rounds)
```

<details><summary>Solution 1</summary>

```python
from_above, rounds = repeat(next_capital, 10)
print(round(from_above, 4), rounds)
```

You should see `5.1537 183`. Capital falls this time, but it ends at the same steady state.

</details>

**2. Change it.** The country saves 40 percent instead of 30. Guess whether the steady state rises by more or less than a third. Then calculate it.

<details><summary>Solution 2</summary>

```python
def more_saving(k):
    return 0.4 * k ** 0.33 + 0.9 * k

higher, rounds = repeat(more_saving, 1)
print(round(higher, 2), round(higher / steady, 2))
```

You should see `7.92 1.54`. Capital rises by more than half. More saving means more capital, and that gives more output to save from.

</details>

**3. Write it yourself.** What does `repeat` do with `wild_market`? Predict it, then try. Use `max_rounds=50`.

<details><summary>Solution 3</summary>

```text
repeat(wild_market, 10, max_rounds=50)
```

You should see `RuntimeError: No stable value after 50 rounds`. That is the limit doing its job. Without it, the code would go on with larger and larger numbers.

</details>

## Common problems

**The code never stops.** There is no limit on the number of rounds. Add one. Then print the change in each round and see whether it gets smaller. More: [Why does my calculation never settle?](topic-not-converging.md)

**It stops, but the answer is wrong.** The tolerance is too large. Make it ten times smaller, and put the answer back into the equation.

**The numbers jump up and down and grow.** The rule moves too far each time. Take smaller steps, or use the gap method from Lesson 3.2.

**Different starting points give different answers.** There may be more than one steady state. In the Solow model, for example, a country with zero capital stays at zero. Try several starting points and report what you find.

*Look things up any time: [What does this message mean?](common-problems.md) · [How do I solve this model?](quick-algorithms.md)*

## Remember

- Always write two stopping rules: "stable" and "too many rounds".
- A small change is not yet the right answer. Check it in another way.
- If repeating fails, try smaller steps or another method.

## Now use your own problem

You have finished Part 3. Choose a small model from a course you have taken, such as a labour market or a firm that sets a price. Write down:

1. What is unknown?
2. What must be true at the solution: a gap of zero, a best choice, or a value that stays the same?
3. Is there a simple case that you can solve by hand?

**You will have** a short program that gives the same answer as your hand calculation in the simple case. Then change one thing that you cannot solve by hand.

**Want to go deeper?** Part 4 puts these tools together: a household that saves, year after year, without knowing what tomorrow brings.
