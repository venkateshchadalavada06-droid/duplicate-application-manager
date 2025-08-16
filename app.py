from flask import Flask, render_template, request, redirect, url_for, flash
import os
from src.file_scanner import scan_directory
from src.hasher import find_duplicates_with_content_verification
from src.categorizer import load_rules, categorize_apps
from src.logger import logger

app = Flask(__name__)
app.secret_key = 'your_secret_key'  # Change this to a secure key in production

# Load rules once
RULES_PATH = os.path.join(os.path.dirname(__file__), "config", "rules.json")
rules = load_rules(RULES_PATH)

# Store state globally (for demo purposes)
# In production, use a DB or session storage
SCANNED_APPS = []
DUPLICATES = {}
CATEGORIZED = {}

@app.route('/', methods=['GET', 'POST'])
def index():
    global SCANNED_APPS, DUPLICATES, CATEGORIZED
    if request.method == 'POST':
        directory = request.form.get('directory')
        if not directory or not os.path.exists(directory):
            flash("Invalid directory path", "danger")
            return redirect(url_for('index'))

        # Scan apps
        apps = scan_directory(directory)
        SCANNED_APPS = apps

        # Use two-step duplicate detection with content verification
        DUPLICATES = find_duplicates_with_content_verification(apps)

        # Categorize all apps
        CATEGORIZED = categorize_apps(apps, rules)

        flash(f"Scan complete. Found {len(DUPLICATES)} verified duplicate groups using two-step detection.", "success")

    return render_template('index.html',
                           duplicates=DUPLICATES,
                           categorized=CATEGORIZED)

@app.route('/remove', methods=['POST'])
def remove_files():
    global SCANNED_APPS, DUPLICATES, CATEGORIZED
    files_to_remove = request.form.getlist('files')
    removed_files = []
    errors = []

    for fpath in files_to_remove:
        try:
            if os.path.isdir(fpath):
                os.rmdir(fpath)
            else:
                os.remove(fpath)
            removed_files.append(fpath)
            logger.info(f"Removed file/folder: {fpath}")
        except Exception as e:
            logger.error(f"Error removing {fpath}: {e}")
            errors.append(fpath)

    flash(f"Removed {len(removed_files)} files/folders.", "success" if not errors else "warning")

    # After removal, rescan directory if possible
    # For simplicity, just clear data here to force fresh scan next time
    SCANNED_APPS.clear()
    DUPLICATES.clear()
    CATEGORIZED.clear()

    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True) 