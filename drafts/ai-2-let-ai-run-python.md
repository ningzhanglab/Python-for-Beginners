# How do I let AI run Python for me?

*Draft for review. Not published. All people and numbers are made up.*

**Before this page:** [How do I ask AI for Python code?](ai-1-ask-for-code.md)

## You will learn

- Choose between three ways to run code that AI writes.
- Protect your files before AI works on your computer.
- Keep code that you can run again without AI.

## Why it matters

Some AI tools only **write** code. Others also **run** it, look at the result and try again. That saves time. It also means that something happens to a file while you are not looking. So ask two questions first: **where does the code run, and what can it reach?**

## Three ways

| | A. I run it | B. AI runs it online | C. AI works in my folder |
| --- | --- | --- | --- |
| Where the code runs | In your notebook | On the AI firm's computer | Usually on yours |
| What AI can see | Only what you paste | The file you upload | Files in the folder, perhaps more |
| Can it change your files? | No | It works on a copy | **Yes** |
| Good for | Learning, homework, private data | A quick look at public data | Many files and steps |
| Main risk | You paste something private | The file leaves your computer | It changes or deletes files |

**Start with A.** Use B or C when A becomes slow, not because they look more modern.

<div data-econ-kit>
<fieldset class="quiz"><legend>Your survey data may not leave the university's computers. You want help with one line of code. Which way fits?</legend>
<div><label><input type="radio" name="way"> A. AI writes, I run</label><p class="ok"><b>Yes.</b> Describe the columns with made-up rows, if the agreement allows it. The data stay where they are.</p></div>
<div><label><input type="radio" name="way"> B. Upload the file</label><p><b>No.</b> An upload sends the data to another company's computer. That is what the agreement forbids.</p></div>
<div><label><input type="radio" name="way"> C. Let AI work in my folder</label><p><b>Not without permission.</b> The code runs on your computer, but the tool usually sends what it reads to the AI company.</p></div></fieldset>
</div>

## Way A. AI writes, I run

1. Send a request with the [five parts](ai-1-ask-for-code.md#a-request-with-five-parts).
2. Read every line before you run it. Look for the words in the table below.
3. Paste it into a **new cell**, under your own code.
4. Run it and compare the result with your check.

| If you see | Ask yourself |
| --- | --- |
| `.to_csv(`, `.to_excel(`, `open(..., "w")` | Which file will it write? Does that file already exist? |
| `remove`, `unlink`, `rmtree` | It deletes. Do I want that? |
| `pip install` | Do I know this package? |
| `requests`, `http` | What does it download or send? |
| `.dropna()`, `.fillna(` | Who disappears? What is invented? |

## Way B. AI runs it online

Several AI chat tools can run Python on a file that you upload. What is available depends on the tool and your account.

1. Check that you **may** upload the file. Public or made-up data are the safe choice.
2. Upload a **copy**.
3. Add this to your request:

```text
Before you calculate anything, tell me the number of rows and columns,
and the smallest and largest value in each number column.

Run the code. Do not estimate the answer.
At the end, give me one complete Python script that starts by reading
the original file and prints every number in your answer.
```

4. Open the code and look at it. An answer **without** code may be a guess.
5. Run the script in your own notebook. The numbers should be the same.

**Save the script the same day.** The online session is temporary, and files made in it may disappear.

## Way C. AI works in my folder

These tools are often called **coding agents**. They can read files, change them and run commands in the folder you open. For the setup, see [Coding agents and permissions](https://econ101.net/ai/01_Setup_Guides/Set_Up_A_Coding_Agent.html).

### Before you start

1. Make a **copy** of the project somewhere the agent cannot reach.
2. Use a practice folder first, with made-up data.
3. Open **only the project folder**, not your whole Documents folder.
4. Leave the setting on that **asks you** before it changes a file or runs a command.
5. Keep passwords and restricted data out of the folder.

A sentence such as "do not touch the raw data" helps, but it does not stop the tool. A copy does protect you.

### A folder that is easy to check

```text
my-project/
    raw/       original files, never changed
    code/      Python files
    output/    tables and figures, made by the code
```

### A first task

```text
Read code/ and raw/survey.csv. Do not change anything yet.
Tell me your plan in at most five steps, and which files you will create.

After I agree:
- Write code/clean.py. It reads raw/survey.csv and writes output/clean.csv.
- Do not change or delete anything in raw/.
- Do not install anything without asking.
- Run the code and show me the number of rows before and after each step.
- Tell me what you did not check.
```

Read the plan before you say yes. This is the cheapest moment to find a misunderstanding.

### Did the original file change?

You do not have to trust the answer. Python can give a file a **fingerprint**: a long code that changes when anything in the file changes. Take it before and after.

```python
import hashlib
from pathlib import Path

def fingerprint(name):
    return hashlib.sha256(Path(name).read_bytes()).hexdigest()

before = fingerprint("education-wages.csv")
print(before[:12])
```

Now let AI work. Then run:

```python
after = fingerprint("education-wages.csv")
print(before == after)
```

**You should see** `True`. If you see `False`, the file changed. Go back to your copy.

`hashlib` comes with Python. You do not need to remember this code. Copy it when you need it.

## Always finish the same way

Whichever way you choose, you are done when **you** can run it again:

1. Save the code in your own notebook or `.py` file.
2. Restart Python and run everything from the top.
3. Compare the main numbers with what AI told you.
4. Write down which tool you used, for what, and the date.

If the number exists only in a chat, you do not have a result yet.

## Practise

**1. Choose a way.** Which would you use, A, B or C?

- a) You want a quick chart of public country data.
- b) You are learning what `groupby` does.
- c) Twelve public files must be cleaned in the same way.

<details><summary>Solution 1</summary>

a) B is quick and the data are public. b) A, because you learn by running it yourself. c) C can save time, with a copy of the folder. You could also use A: ask for one function, test it on one file, then write the loop from Lesson 1.6.

</details>

**2. Read before you run.** AI sends you this. What is wrong with it?

```text
survey = pd.read_csv("education-wages.csv")
survey = survey.loc[survey["employed"] == 1]
survey.to_csv("education-wages.csv", index=False)
```

<details><summary>Solution 2</summary>

The last line writes over the original file. The people without a job would be gone for good. Write to a **new** name, such as `employed-only.csv`.

</details>

**3. Write it yourself.** AI says: "The mean wage is 21.02." There is no code. Write one sentence to send back.

<details><summary>Solution 3</summary>

For example: "Show me the complete code that starts by reading the file, run it, and print how many wages went into this mean." The number happens to be right, but you cannot know that yet.

</details>

## Common problems

**AI says it cannot see the file.** It may not be able to use files in this chat, or the upload failed. Use Way A and describe the columns.

**The code runs online but not on my computer.** The versions or the file location are different. See [What does this message mean?](common-problems.md)

**I get a different number from AI.** Compare the number of rows first. Then compare one step at a time until the two differ.

**It changed more than I asked.** Do not repair it on top. Go back to your copy and give a smaller task.

## Remember

- Ask where the code runs and what it can reach.
- Begin with A. Make a copy before C.
- Keep the code, and run it again yourself.

**Next:** [Can I trust the result?](ai-3-trust-the-result.md)
