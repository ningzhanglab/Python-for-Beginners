# 0. Get Python running

*Draft for review. Not published.*

**Nothing is needed before this page:** no programming experience.

## You will learn

- Say why Python is still worth learning when AI can write it.
- Run one line of Python in your browser.
- Set up Python on your own computer, in one folder.
- Check that Python, pandas and your files all work.
- Know what to do first when something fails.

## Why it matters

You can start in the browser today. You will want Python on your own computer later: files stay where you put them, and restricted data often may not be uploaded to an online service.

**If installation fails, do not stop here.** Go on with Lesson 1.1 in the browser and come back to this page later.

## Why learn Python when AI can write it?

**Because AI can write the code, but you have to know whether the answer is right.**

Here is an example you will meet in Lesson 1.7. A survey stores "did not answer" as `-99`. Someone asks for the mean wage, and the code turns every `-99` into 0. It runs without an error and gives 19.14 dollars an hour. That looks normal. The right answer is **21.02**. Only a person who can read the line and knows the data will notice.

| AI can help you | You still have to |
| --- | --- |
| Write a line of code | Say exactly what you want to know |
| Explain an error message | Check that the repair did not change the result |
| Try several methods quickly | Choose the one that fits your question and data |
| Write a sentence about the result | Decide whether the data support it. It is your name on the paper |

You do not have to memorize everything. You need enough to **ask clearly, read what comes back, and check it**. That is what Part 1 teaches, and you can do all of it without AI.

### Why Python?

| Reason | What it means for you |
| --- | --- |
| AI tools can run it, not only write it | ChatGPT, Claude and Gemini can all run Python for some tasks. They can see an error and try again |
| AI models know it well | They have seen a great deal of Python, and they often choose it themselves |
| It is free | You, your co-author and an AI tool can run the same code without a license |
| One language does many jobs | Clean data, run a regression, draw a chart, and solve a model in Part 4 |
| It is written in steps | You can run and check one line at a time |

<details><summary>Is Python always the best choice? What about Stata and R?</summary>

No. Stata and R are excellent for statistics, and AI can write both. If your co-authors use Stata, keep using it. Python is a good **second** language: you can redo a result in it and see whether the two agree. See [Why is my result different from Stata?](topic-stata-differences.md)

"AI often chooses Python" does not mean "Python is always right". A [2025 study of eight AI models](https://arxiv.org/abs/2503.17181) found that all of them preferred Python, sometimes even for tasks where another language fits better.

**Where the facts come from** (checked on December 24, 2026): the official pages of [ChatGPT](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt), [Claude](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool) and [Gemini](https://ai.google.dev/gemini-api/docs/code-execution) say that these tools can run Python. The pages for Claude and Gemini are written for developers. What you can use depends on your account and may change.

</details>

## Part A. Run one line in the browser

1. Open [Google Colab](https://colab.research.google.com/) and sign in with a Google account.
2. Choose **New notebook**.
3. Click the empty box, called a **cell**, and type the line below.
4. Click the round run button to its left. The first run can take a little longer.

```python
(18 + 30 + 24) / 3
```

**You should see** `24.0`. That is the mean hourly wage of three made-up people. You have run Python.

If Colab does not open on your network, go straight to Part B.

## Part B. Set up your own computer

You will install two free tools:

- **VS Code**, the window where you write and run code.
- **uv**, a small tool that downloads Python and the packages you need. It keeps them in a **virtual environment**, a separate folder for each project.

<details><summary>What is a virtual environment, and why not just install Python?</summary>

A **virtual environment** is a folder with its own Python setup and its own packages, for one project. Think of a separate toolbox for each project, instead of one big toolbox for everything. In Step 4, uv makes this toolbox for you: a hidden folder named `.venv`.

| | One Python for everything | A virtual environment |
| --- | --- | --- |
| Where packages go | One shared place | The `.venv` folder of this project |
| You update pandas for a new project | An old project may stop working | Other projects do not change |
| Something breaks | Hard to tell what to repair | Delete `.venv` and make it again |
| A co-author wants the same setup | You have to remember what you installed | You can give them a list of this project's packages |
| What you must remember | Nothing at first | Open the right folder and choose `.venv` as the kernel |

**An example.** Your thesis uses an older version of pandas. A new course needs the newest one. With one shared Python, you can have only one of the two. With two folders, each project keeps its own.

**What uv does.** `uv venv` makes the folder. If your computer does not have Python 3.12, uv downloads it too. `uv pip install` then puts packages into the `.venv` of the folder you have open.

**Do I have to activate it?** Many websites tell you to "activate" the environment first. With uv and VS Code you do not need to: uv finds `.venv` in the open folder, and you choose it as the kernel in VS Code.

**For your next project,** make a new folder, open it in VS Code and repeat Step 4. Do not copy or move a `.venv` folder, because it may stop working. Make a new one instead.

**And in Colab?** You do not need any of this. Colab gives you a fresh Python each time.

</details>

*Already using Anaconda?* If pandas works in your notebooks, keep your setup and go to Part C. In Check 1 you will then see your own Python version and folder.

### Step 1. Install VS Code

1. Download [VS Code](https://code.visualstudio.com/) and install it.
2. Open it and click the **Extensions** icon on the left side.
3. Install two extensions published by Microsoft: **Python** and **Jupyter**.

### Step 2. Make one folder

1. Create a folder named `python-work` somewhere easy to find, such as Documents.
2. In VS Code choose **File → Open Folder** and select it.
3. If VS Code asks whether you trust the authors, choose **Yes**. You made this folder yourself. For a folder from someone else, look at its contents first.

### Step 3. Install uv

In VS Code choose **Terminal → New Terminal**. A **terminal** is a place to type commands to your computer. It is not Python.

<div data-econ-kit>
<div class="tabs"><p class="lab">Paste this line into the terminal and press Enter</p><fieldset><legend class="sr">Paste this line into the terminal and press Enter</legend><label><input type="radio" name="os" value="a" checked>Mac</label><label><input type="radio" name="os" value="b">Windows</label></fieldset>
<div class="pa"><div class="code"><div class="codebar"><span>Terminal</span><button data-copy="uv-mac">Copy code</button></div><pre id="uv-mac">curl -LsSf https://astral.sh/uv/install.sh | sh</pre></div></div>
<div class="pb"><div class="code"><div class="codebar"><span>Terminal</span><button data-copy="uv-win">Copy code</button></div><pre id="uv-win">winget install --id=astral-sh.uv -e</pre></div></div></div>
</div>

Both commands come from the [official uv page](https://docs.astral.sh/uv/getting-started/installation/).

**Now quit VS Code completely and open it again**, so that it can find the new tool. Open a new terminal and check:

```sh
uv --version
```

**You should see** `uv` followed by a version number.

### Step 4. Install Python and the packages

A **package** is code that other people wrote and you can reuse, such as pandas for tables.

Check that VS Code still shows `python-work` as the open folder. All lines below go in the terminal, one at a time. They are the same on Mac and Windows. First get Python itself:

```sh
uv venv --python 3.12
```

This puts Python in a hidden folder named `.venv` inside `python-work`.

Now choose **one** of two ways to install the packages. Both work for every lesson.

**Way 1. Install the common packages yourself.** You see exactly what you ask for. The table below says what each one is for. If you want to start small, leave out the last two names and add them when you need them.

```sh
uv pip install ipykernel pandas matplotlib statsmodels openpyxl
```

| Package | Why you need it | First used |
| --- | --- | --- |
| `ipykernel` | Lets VS Code run your notebook. You do not need to install `jupyter` separately | Step 5 |
| `pandas` | Reads and cleans tables. Brings `numpy`, for calculating with many numbers | Part C below |
| `matplotlib` | Draws charts | Lesson 1.5 |
| `statsmodels` | Fits regressions. Brings `scipy`, for solving models | Lesson 2.3 |
| `openpyxl` | Reads and writes Excel files | When you use Excel |

**Way 2. Install the whole list in one go.** This is quicker, and you get exactly the versions that this tutorial was tested with.

```sh
uv pip sync https://ningzhanglab.github.io/Python-for-Beginners/downloads/requirements.txt
```

**You should see**, in both ways, package names with a `+` in front.

<details><summary>Why are there so many packages? Is this too much for my computer?</summary>

The list has about 60 names, but you will only use a few of them yourself. The others are small helpers. For example, matplotlib needs one package to read fonts and another to handle images. Way 1 brings most of the same helpers: five packages become about 50.

- **Space:** about 300 MB in both ways, measured on a Mac.
- **Place:** everything goes into `.venv` inside `python-work`. It does not change other programs or another Python on your computer. uv also keeps a copy of its downloads, so that it need not fetch them again.
- **Undo:** delete the `.venv` folder and the packages are gone from your project. Your notebooks and data stay.
- **Nothing runs by itself.** A package only does something when your code uses it.

</details>

### Step 5. Open a notebook

1. Press **Ctrl+Shift+P** (on a Mac, **Cmd+Shift+P**), type `new jupyter` and choose **Create: New Jupyter Notebook**.
2. Click **Select Kernel** at the top right, then **Python Environments**, then the entry that contains `.venv`. The **kernel** is the Python that runs your cells.
3. Save the file in `python-work` as `first.ipynb`.

## Part C. Three checks

Run each check in its own cell.

**Check 1. Is this the right Python?**

```python
import sys
print(sys.version.split()[0])
print(sys.executable)
```

**You should see** a version that starts with `3.12`, then a location that contains `python-work` and `.venv`.

**Check 2. Does pandas work?**

```python
import pandas as pd
people = pd.DataFrame({
    "person": ["A", "B", "C"],
    "wage": [18, 30, 24],
})
print(people["wage"].mean())
```

**You should see** `24.0`, the same answer as in the browser.

**Check 3. Can Python save and read a file?**

```python
people.to_csv("check.csv", index=False)
again = pd.read_csv("check.csv")
print(again.shape)
```

**You should see** `(3, 2)`: three rows and two columns. A file named `check.csv` also appears in your folder.

## Try it

### 1. Change one number

In Check 2 change `30` to `36`. Write down the new mean before you run the cell.

<details><summary>Solution 1</summary>

The mean becomes `26.0`, because (18 + 36 + 24) / 3 = 26. If you still see `24.0`, the cell has not been run again.

</details>

### 2. Close it and come back

Save the notebook, quit VS Code and open it again. Open `python-work`, then `first.ipynb`, and choose **Run All**.

<details><summary>Solution 2</summary>

All three checks should pass again. Your text and code were saved. The values in memory were not, so you must run the cells from the top each time you come back.

</details>

### 3. Cause an error on purpose

Run this line in a new cell. Read only the **last line** of the message.

```python
pd.read_csv("chek.csv")
```

<details><summary>Solution 3</summary>

The last line is `FileNotFoundError: [Errno 2] No such file or directory: 'chek.csv'`. It names the file that Python could not find. The file is called `check.csv`, so the name is misspelled. Nothing is broken: correct the name and run the cell again.

</details>

## When it goes wrong

Most problems have one of three causes. Try these first:

1. **Quit VS Code completely** and open it again, so that it finds new tools.
2. **Open the right folder:** File → Open Folder → `python-work`.
3. **Choose the right Python:** click the kernel name at the top right and choose `.venv`.

Still stuck? Open the line that matches your message.

### Installation

<details><summary><code>command not found: uv</code> or <code>'uv' is not recognized</code></summary>

The terminal was open before uv was installed.

1. Quit VS Code completely. On a Mac use **Code → Quit**; closing the window is not enough.
2. Open it again, open a new terminal and run `uv --version`.
3. Still not found? Run the install command from Step 3 again and read its last lines.

</details>

<details><summary><code>'winget' is not recognized</code> (Windows)</summary>

Install **App Installer** from the Microsoft Store and open a new terminal. If the Store is blocked, use another method from the [official uv page](https://docs.astral.sh/uv/getting-started/installation/).

</details>

<details><summary><code>No virtual environment found</code> or <code>A virtual environment already exists</code></summary>

- **Not found:** open `python-work` in VS Code, then run `uv venv --python 3.12`.
- **Already exists:** you have done this step. Go on to the next line.

</details>

<details><summary><code>SyntaxError</code> after pasting an install command</summary>

You pasted a command for the computer into Python. Lines that start with `uv`, `winget` or `curl` go in the **terminal**, not in a notebook cell. If the terminal line starts with `>>>`, type `exit()`, press Enter and try again.

</details>

<details><summary><code>running scripts is disabled on this system</code> (Windows)</summary>

You can ignore this message here. The commands on this page work without it. Do not change the security setting that some websites mention.

</details>

<details><summary><code>.venv</code> is not in the kernel list</summary>

1. Check that `python-work` is the open folder, not a single file.
2. Check that the **Python** and **Jupyter** extensions are installed.
3. Check that the install lines from Step 4 finished without an error.
4. Quit VS Code, open it again and choose **Select Kernel → Python Environments**.

</details>

<details><summary>The download stops, or you may not install software</summary>

Run the same line again; uv keeps what it already has. Then try another network, such as a phone hotspot. On a managed computer, ask your IT support. Until then, work in the browser.

</details>

### A package is missing

<details><summary>VS Code asks for <code>ipykernel</code>, or says that Jupyter is not installed</summary>

Step 4 installs `ipykernel`, so you have probably chosen another Python. Click the kernel name at the top right and choose `.venv`. If `.venv` is already chosen, run the install lines from Step 4 again.

</details>

<details><summary>You want to use Jupyter in the browser instead of VS Code</summary>

This is optional. It needs one more package. In the terminal, with `python-work` open, run these two lines, one at a time:

```sh
uv pip install jupyterlab
```

```sh
uv run jupyter lab
```

Jupyter opens in your browser. Keep the terminal open while you work. To stop, press **Ctrl+C** in the terminal.

</details>

<details><summary><code>ModuleNotFoundError: No module named 'pandas'</code></summary>

The package is not in the Python that runs this notebook. Usually it is installed, but in another Python. Run this:

```python
import sys
print(sys.executable)
```

- **No `python-work` and `.venv` in the answer:** click the kernel name at the top right and choose `.venv`.
- **Both are there:** the installation did not finish. Run the install lines from Step 4 again, then restart the kernel.

</details>

<details><summary>The missing package was never installed, such as <code>jinja2</code></summary>

Step 4 covers the packages that the lessons need. To add one more:

**On your computer,** in the terminal, with `python-work` open:

```sh
uv pip install jinja2
```

**In Colab,** in a cell:

```text
%pip install jinja2
```

Then restart the kernel and run everything from the top. If you run the `uv pip sync` line (Way 2) again later, it removes the packages you added. Add them again.

</details>

<details><summary>The package has a different name when you install it</summary>

The name in the message is not always the name you install:

| Message names | Install |
| --- | --- |
| `pandas`, `numpy`, `matplotlib`, `statsmodels`, `scipy`, `openpyxl` | Nothing. They came with the setup, so the notebook probably uses the wrong Python |
| `jinja2` | `jinja2` |
| `linearmodels` | `linearmodels` (already there on your computer, not always in Colab) |
| `sklearn` | `scikit-learn` |
| `bs4` | `beautifulsoup4` |
| `yaml` | `pyyaml` |

Look the name up before you install it. A package with an almost identical name can be someone else's code.

</details>

<details><summary><code>No module named pip</code></summary>

A website told you to use `pip install` or `%pip install`. The Python in your `.venv` folder does not include pip. Use the terminal and write `uv` in front: `uv pip install` and the name.

</details>

### Files

<details><summary><code>FileNotFoundError</code></summary>

Python looks in one folder only. See which one, and what is there:

```python
from pathlib import Path
print(Path.cwd())
print([file.name for file in Path.cwd().iterdir()])
```

- **Your file is not in the list:** move it into that folder.
- **The name looks different:** copy the name from the list. `wages.csv` may really be `wages.csv.csv`.

</details>

**Another message?** See the full page: [Python will not install or start](topic-installation-errors.md).

**For any error, do four things in this order:**

1. Read the last line.
2. Look for it on this page.
3. Restart, then run everything from the top.
4. If it still fails, ask a person or an AI assistant. Give the full message, your system (Mac or Windows) and the step you were on. Remove passwords and private information first.

## Recap

- The browser is enough to begin. Your own computer is better for your own data.
- Commands for the computer go in the terminal. Python goes in a notebook cell.
- Keep the notebook and its data in the same folder.
- If Python cannot find something, check the kernel, then the folder, then the spelling.
