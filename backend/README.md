TruthTracker Django project (full logic)

How to run:
1. Create virtualenv and install requirements:
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt

2. Run migrations and start server:
   python manage.py migrate
   python manage.py runserver

3. POST to /api/display_truth_table/ with JSON payload:
   {
     "activity_vars": {"Exercise":"p","Meditation":"q"},
     "rules": ["p -> q","p AND q"],
     "weekly_log": [
        {"p": true, "q": false},
        {"p": true, "q": true},
        {"p": false, "q": false},
        {"p": false, "q": true},
        {"p": true, "q": false},
        {"p": false, "q": false},
        {"p": true, "q": true}
     ]
   }
