import os
from src.logger import logger

def scan_directory(directory):
    """
    Recursively scans the given directory for application files or folders.
    Returns a list of full file paths.
    """
    logger.info(f"Scanning directory: {directory}")
    app_files = []

    for root, dirs, files in os.walk(directory):
        # Consider both files and directories as applications
        # Because apps may be folders (e.g., installed software)
        for name in files:
            full_path = os.path.join(root, name)
            app_files.append(full_path)
        for name in dirs:
            full_path = os.path.join(root, name)
            app_files.append(full_path)

    logger.info(f"Total items found: {len(app_files)}")
    return app_files 