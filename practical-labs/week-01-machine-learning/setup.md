# Set up the Week 01 lab

From the repository root in PowerShell, create a Python environment and install the lab packages.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r practical-labs/week-01-machine-learning/requirements.txt ipykernel
code .
```

Install the Microsoft Python and Jupyter extensions in VS Code. Open `practical-labs/week-01-machine-learning/starter/attendance-starter.ipynb`, select the `.venv` Python kernel using **Select Kernel**, then run the first two code cells. Expect 720 rows and 432/144/144 for the split. Using the interpreter path avoids changing PowerShell execution policy.

In Google Colab, use **File → Upload notebook**, then upload `datasets/attendance.csv` using the Files pane. If the selected runtime has a different scikit-learn version, run `%pip install scikit-learn==1.9.1` in a new cell and restart the session before running the notebook. Colab is optional. Share fictional inputs only.

If installs are unavailable, open slides 19, 21 and 23 in the student platform and use the offline worksheet procedure.
