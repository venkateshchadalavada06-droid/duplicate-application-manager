# Duplicate Application Manager

## Overview
This project scans directories to detect duplicate applications based on file content, categorizes applications based on predefined rules, and allows users to remove duplicate files/folders via a web interface.

## Features
- **Two-step duplicate detection**: Hash comparison + content verification for 100% accuracy
- Content-based duplicate detection using SHA-256 hashing.
- Rule-based application categorization loaded from `config/rules.json`.
- Modern, minimal web UI built with Flask and responsive design.
- Interactive features: select all/none, copy file paths, confirmation dialogs.
- Logging of operations and errors.

## Setup
1. Create a Python virtual environment (recommended).
2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run the Flask app:
   ```
   python app.py
   ```
4. Open your browser at `http://127.0.0.1:5000/`

## Testing with Demo Files

The project includes a `test_demo/` directory with sample files to test the functionality:

### Quick Test
Run the test script to see the functionality in action:
```bash
python test_demo.py
```

### Web Interface Test
1. Run the Flask app: `python app.py`
2. Open browser to `http://127.0.0.1:5000/`
3. Enter the path: `D:\duplicate_app_manager\test_demo`
4. Click "Scan" to see duplicate detection and categorization

### Demo File Structure
- **Duplicate Files**: `duplicate_file1.txt`, `duplicate_file2.txt`, `another_duplicate.txt` (same content, different names)
- **Duplicate Folders**: `duplicate_folder1/` and `duplicate_folder2/` (identical content)
- **Categorized Files**: Organized into Games, Utilities, Office, Development, and Media categories
- **Expected Results**: 4 duplicate groups and 6 categories

## Usage
- Enter the directory path to scan for duplicate applications.
- View duplicates grouped by content hash (verified through two-step detection).
- Select duplicates to remove.
- View categorized applications.

## Duplicate Detection Algorithm

The application uses a **two-step verification process** for maximum accuracy:

1. **Test Case 1 - Hash Comparison**: 
   - Generate SHA-256 hash for each file/folder
   - Group files by their hash values
   - If hashes are different → files are unique
   - If hashes are same → proceed to Test Case 2

2. **Test Case 2 - Content Verification**:
   - For files with matching hashes, compare actual content
   - Byte-by-byte comparison for files
   - Recursive comparison for directories
   - If content matches → files are duplicates
   - If content differs → files are unique (hash collision handled)

This approach ensures **100% accuracy** and handles rare hash collisions.

## Configuration
- Modify categorization rules in `config/rules.json` as needed.

## Logs
- Logs are saved in `logs/app_manager.log`.

## Notes
- For directories with large content, scanning and hashing may take time.
- Make sure you have proper permissions to read and remove files. 