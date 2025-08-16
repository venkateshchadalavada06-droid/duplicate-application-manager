# Test Demo Files for Duplicate Application Manager

This directory contains demo files to test the duplicate application manager functionality.

## Test Structure

### Duplicate Files (Content-based detection)
- `duplicate_file1.txt` and `duplicate_file2.txt` - Identical content, different names
- `another_duplicate.txt` - Same content as above, different name
- These should be detected as duplicates regardless of filename

### Duplicate Folders (Directory-based detection)
- `duplicate_folder1/` and `duplicate_folder2/` - Identical content inside
- Both contain `test_file.txt` with the same content
- These should be detected as duplicate directories

### Categorization Test Files
- **Games**: `Games/sample_game.exe`
- **Utilities**: `Utilities/system_tool.exe` and `Utilities/duplicate_tool.exe` (duplicates)
- **Office**: `Office/document.pdf`
- **Development**: `Development/code_compiler.py`
- **Media**: `Media/video_player.exe`

### Non-Duplicate Files
- `different_content.txt` - Different content, should not be detected as duplicate

## Expected Results When Testing

1. **Duplicate Detection**: Should find 3 groups of duplicates:
   - Group 1: `duplicate_file1.txt`, `duplicate_file2.txt`, `another_duplicate.txt`
   - Group 2: `Utilities/system_tool.exe`, `Utilities/duplicate_tool.exe`
   - Group 3: `duplicate_folder1/`, `duplicate_folder2/`

2. **Categorization**: Should categorize files into:
   - Games: 1 file
   - Utilities: 2 files (including duplicates)
   - Office: 1 file
   - Development: 1 file
   - Media: 1 file
   - Others: 3 files (duplicate files and different_content.txt)

## How to Test

1. Run the Flask application: `python app.py`
2. Open browser to `http://127.0.0.1:5000/`
3. Enter the path: `D:\duplicate_app_manager\test_demo`
4. Click "Scan" and observe the results 