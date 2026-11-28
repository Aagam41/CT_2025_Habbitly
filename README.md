# CT 2025 – Habbitly (Personal Productivity Analyzer)

**Habbitly** is a habit-tracking and productivity-analysis app that goes beyond simply logging activities: it evaluates whether a user's daily actions satisfy their own productivity rules, expressed as logical propositions and truth tables. Built as a full-stack web app (Next.js frontend + Django backend) with a computational-thinking (CT) mapping at its core.

## Motivation

With increasing distractions and reduced attention spans, students struggle to stay disciplined and consistent with their habits. Most existing habit trackers only log activities and fail to link them to logical conditions or outcomes. Habbitly addresses this by turning everyday activities into Boolean propositions and user-defined rules into logical expressions, then evaluating daily logs against those rules — providing interpretable feedback and visualizations that help students analyze the outcomes of their actions and stay motivated toward productivity targets.

## What it does

- **Track daily activities** (study, sleep, exercise, …) as Boolean propositions.
- **Define productivity rules** as logical expressions (e.g. `study AND exercise -> TV`).
- **Generate truth tables** for each rule and evaluate daily logs against them.
- **Visualize consistency** of each activity and rule satisfaction across the week.
- **CT mapping** exposing decomposition, abstraction, and algorithm design as first-class concepts in the UI.

## Screenshots

### Activities

![Activities](images/activities.png)

### Analytics

![Analytics](images/analytics.png)

### Calendar

![Calendar](images/calendar.png)

### Computational Thinking mapping

![CT mapping](images/ct_mapping.png)

## Tech stack

- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS, Radix UI, Recharts.
- **Backend:** Django 5, Django REST Framework, SQLite (dev), NumPy/Matplotlib for truth tables.
- **Logic engine:** Python propositional-logic evaluator (truth tables, rule evaluation).

## Project structure

```
.
├── frontend/habbitly/      # Next.js app
├── backend/                # Django REST API
│   ├── tracker/            # views, serializers, utils (truth tables)
│   ├── data/               # activities + rules JSON
│   └── requirements.txt
├── images/                 # App screenshots
├── latex/                  # Beamer presentations (source + compiled PDFs)
├── CT_final_Project.ipynb  # Logic engine notebook
└── docs/persona.txt        # Project persona / motivation
```

## Running locally

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

API endpoint: `POST http://127.0.0.1:8000/api/display_truth_table/`

### Frontend

```bash
cd frontend/habbitly
npm install
npm run dev
```

Open http://localhost:3000

## Logic engine notebook

`CT_final_Project.ipynb` implements the propositional-logic evaluator: normalization, tokenization, infix→postfix conversion, truth-table generation, and evaluation of rules against daily logs.

## Presentations

The `latex/` folder contains the Beamer presentation sources and compiled PDFs:

- `Final_Presentation.pdf` / `Final Presentation/Presentation.tex`
- `Presentation.pdf` / `Presentation/document.tex`

To rebuild:

```bash
cd latex/Final\ Presentation
pdflatex Presentation.tex

cd ../Presentation
pdflatex document.tex
```

## References

See `docs/persona.txt` for the original project persona, problem statement, abstract, and deliverables.
```
path: /home/aagamsheth/CT_2025_Habbitly/README.md