# Python will not install or start · Installation errors

*Draft for review. Not published.*

**You want** Python to run on your computer, and something in [Lesson 0](lesson-0-get-python-running.md) failed.

## Quick answer

Most setup problems have one of three causes:

1. The terminal was open before the tool was installed. **Quit VS Code completely and open it again.**
2. The wrong folder is open. **Open `python-work` with File → Open Folder.**
3. The notebook uses a different Python. **Choose `.venv` as the kernel.**

Try these three first. If you need to work now, use [Google Colab](https://colab.research.google.com/) and fix this later.

## Find your message

| You see | Go to |
| --- | --- |
| `command not found: uv`, `'uv' is not recognized` | [The computer cannot find uv](#the-computer-cannot-find-uv) |
| `'winget' is not recognized` | [winget is missing](#winget-is-missing) |
| Typing `python` opens the Microsoft Store, or asks for developer tools on a Mac | [Typing python opens something else](#typing-python-opens-something-else) |
| `running scripts is disabled on this system` | [Windows blocks a script](#windows-blocks-a-script) |
| `No virtual environment found`, `A virtual environment already exists` | [Messages about the virtual environment](#messages-about-the-virtual-environment) |
| `SyntaxError: invalid syntax` | [An install command gives a SyntaxError](#an-install-command-gives-a-syntaxerror) |
| `No module named 'pandas'`, `No module named pip` | [Python cannot find a package](#python-cannot-find-a-package) |
| No `.venv` in the kernel list, or cells do not run | [The notebook has no working kernel](#the-notebook-has-no-working-kernel) |
| `FileNotFoundError` | [Python cannot find your file](#python-cannot-find-your-file) |
| A download stops or times out | [The download fails](#the-download-fails) |

## The computer cannot find uv

**Means:** uv is not installed, or this terminal opened before it was.

1. Quit VS Code completely. On a Mac use **Code → Quit**; closing the window is not enough.
2. Open it again, open a new terminal and run `uv --version`.
3. Still not found? Run the install command again and read its last lines. They may name one more step.

**Fixed when** `uv --version` shows a number.

## winget is missing

**Means:** this Windows computer does not have Microsoft's App Installer, or it is blocked.

Install **App Installer** from the Microsoft Store, then open a new terminal. If the Store is blocked, use another method from the [official uv page](https://docs.astral.sh/uv/getting-started/installation/), or ask your IT support.

## Typing python opens something else

**Means:** your system has a shortcut called `python` that is not the one in your folder. This does not mean that your setup failed.

You do not need the word `python` on its own in this tutorial. Run notebooks in VS Code with the `.venv` kernel. To run a file from the terminal, start the line with `uv run`:

```sh
uv run python my_file.py
```

This uses the Python in the `.venv` folder of `python-work`.

## Windows blocks a script

**Means:** Windows stopped a file named `Activate.ps1`. VS Code may try to run it when you open a terminal.

**You can ignore this message here.** The commands in Lesson 0 find `.venv` on their own, so nothing needs to be activated. Some websites tell you to change the Windows execution policy. You do not need to change that security setting for this tutorial.

## Messages about the virtual environment

A **virtual environment** is a folder that holds Python and packages for one project. Here it is `.venv` inside `python-work`.

- `No virtual environment found`: open `python-work`, then run `uv venv --python 3.12`.
- `A virtual environment already exists`: it is already there. Go on to the next step.

**To start again,** run the two lines below. The first deletes everything in `.venv` and makes a new one. Your notebooks and data are outside that folder and stay as they are. If you installed the packages yourself, repeat those lines instead of the second one.

```sh
uv venv --python 3.12 --clear
```

```sh
uv pip sync https://ningzhanglab.github.io/Python-for-Beginners/downloads/requirements.txt
```

## An install command gives a SyntaxError

**Means:** you typed a command for the computer into Python.

Lines that start with `uv`, `winget` or `curl` go in the terminal. If the terminal line starts with `>>>`, you are inside Python there too: type `exit()` and press Enter, then try again.

## Python cannot find a package

**Means:** the package is not in the Python that runs this notebook. It may be installed in another one.

Run this in the notebook:

```python
import sys
print(sys.executable)
```

- **The location does not contain `python-work` and `.venv`:** click the kernel name at the top right and choose the `.venv` entry.
- **It does contain them:** the installation did not finish. Run the install lines from Step 4 of Lesson 0 again, then restart the kernel.

### Add one more package

This tutorial installs the packages that most lessons need. To add another one, such as `jinja2`, open `python-work` and run this in the terminal:

```sh
uv pip install jinja2
```

In Colab, run `%pip install jinja2` in a cell. Then restart the kernel. If you run the `uv pip sync` line again later, it removes the packages you added.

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

`No module named pip` means that you used `pip install` or `%pip install` on your computer. The Python in `.venv` does not include pip. Use `uv pip install` in the terminal.

## The notebook has no working kernel

Check these in order:

1. `python-work` is the open folder, not a single file.
2. The **Python** and **Jupyter** extensions are installed.
3. VS Code does not show **Restricted Mode** at the bottom or top. If it does, and the folder is your own, choose **Manage** and trust it.
4. The install lines from Step 4 of Lesson 0 have finished without an error.
5. Quit VS Code, open it again and choose **Select Kernel → Python Environments**.

If VS Code says that a cell needs the `ipykernel` package, you have probably chosen a different Python. Choose `.venv`, which already includes it.

## Python cannot find your file

Run this to see where Python is looking and what is there:

```python
from pathlib import Path
print(Path.cwd())
print([file.name for file in Path.cwd().iterdir()])
```

- **Your file is not in the list:** move it into the folder shown.
- **The name looks different:** copy the name from the list. Windows can hide the ending, so `wages.csv` may really be `wages.csv.csv`.

## The download fails

University, company and public networks sometimes block downloads.

1. Run the same line again. uv keeps what it has already downloaded.
2. Try another network, such as a phone hotspot.
3. On a managed computer, ask your IT support which method is allowed. Do not turn off security software.

## Ask for help

Copy this and fill in the gaps. Remove passwords, private file names and data.

> I am setting up Python with uv and VS Code on **[Mac or Windows]**. I was on step **[number]** of Lesson 0. I ran **[the exact line]** and saw **[the full message]**. I have already restarted VS Code, checked the open folder and checked the kernel. Explain the cause in plain words, then give me one step to try. Do not suggest changing security settings.

Read any command before you run it. Do not run one that deletes files or asks for your password unless you understand why.
