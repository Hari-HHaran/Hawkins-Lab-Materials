# Install and run on Windows

1. Install Node.js 22.12+ and VS Code. Install pnpm 10 if needed with `npm.cmd install --global pnpm@10`. Open a fresh PowerShell terminal and check `node --version` and `pnpm.cmd --version`.
2. Open the HawKins Lab checkout with `code .` from its root.
3. In VS Code PowerShell, run:

```powershell
Set-Location .\student-platform
pnpm.cmd install --frozen-lockfile
pnpm.cmd dev
```

Open `http://127.0.0.1:5173/`. The `.cmd` suffix uses the Windows shim and works when execution policy blocks pnpm's PowerShell script. With 5173 in use, stop the process that owns it or launch a student-only server using `pnpm.cmd dev --port 5175`. The private presenter requires 5173.

## Build and test

```powershell
pnpm.cmd test
pnpm.cmd build
pnpm.cmd preview
```

Open `http://127.0.0.1:4173/` for the production preview. After package installation, the core lesson, assets, model playground and quizzes work locally without paid services or external requests.

The Python tools, notebook setup and optional Colab route are in [Week 01 lab setup](../practical-labs/week-01-machine-learning/setup.md).
