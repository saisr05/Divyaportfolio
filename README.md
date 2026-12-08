# Divya's portfolio

A personal website with an AI chat that answers questions about Divya. It runs on your computer only.

The website and the chat are two programs. Both must be running.

## What you need

- Node.js (check with `node -v` and `npm -v`)
- Python (check with `py --version`)
- The file `backend\.env` already filled in with the gateway details

## First time only

Open PowerShell in this project folder.

**1. Website packages**

```powershell
npm install
```

**2. Python packages**

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
cd ..
```

If `backend\.env` is missing, copy `backend\.env.example` to `backend\.env` and fill in the values. Do not share that file.

## Every time you want to use it

Keep **two** terminals open.

**Terminal 1 — chat backend**

```powershell
cd C:\Users\C9R9F3\Documents\divya-portfolio\backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --port 8000
```

Leave this window open. When it is ready, open http://localhost:8000/api/health in the browser. You should see `"configured": true`.

**Terminal 2 — website**

```powershell
cd C:\Users\C9R9F3\Documents\divya-portfolio
npm run dev
```

Open http://localhost:5173 and click the chat button at the bottom right.

To stop, press `Ctrl + C` in each terminal.

## Using the chat

- Type a question and press send.
- After an answer, tap a suggested question to keep going.
- Switch language with **EN**, **తెలుగు**, or **हिन्दी**.
- The speaker button reads the answer aloud if your computer has that voice.
- The mic needs a speech model that this network cannot download, so **type your question**.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| `npm` is not recognised | Close the terminal, open a new one, and try again. |
| Chat says something went wrong | Terminal 1 is not running. Start the backend again. |
| Health page says `"configured": false` | Fill the missing names in `backend\.env`, then restart Terminal 1. |
| Port 8000 is already in use | The backend is already running. Use that window, or press `Ctrl + C` there and start it again. |
| Bot does not know a new fact | Edit the files below, then restart Terminal 1. |

## Change what the bot knows

- Extra details (hobbies, goals, values): edit `backend\knowledge\extra_info.md`
- Resume: replace `public\resume\resume.pdf`
- Website text (projects, skills, links): edit `src\data\portfolio.js`

After a knowledge or resume change, stop Terminal 1 with `Ctrl + C` and start it again.
