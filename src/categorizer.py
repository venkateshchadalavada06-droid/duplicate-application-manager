import json
import os
from src.logger import logger

def load_rules(rule_path):
    try:
        with open(rule_path, 'r') as f:
            rules = json.load(f)
        logger.info(f"Loaded categorization rules from {rule_path}")
        return rules
    except Exception as e:
        logger.error(f"Error loading rules: {e}")
        return {}

def categorize_app(path, rules):
    path_lower = path.lower()
    
    # First, check if the path contains any of the category folder names
    for category in rules.keys():
        if category.lower() in path_lower:
            return category
    
    # Then check for keywords in the path
    for category, keywords in rules.items():
        for keyword in keywords:
            if keyword in path_lower:
                return category
    
    return "Others"

def categorize_apps(app_paths, rules):
    categorized = {}
    for app in app_paths:
        cat = categorize_app(app, rules)
        categorized.setdefault(cat, []).append(app)
    logger.info(f"Categorized {len(app_paths)} applications into {len(categorized)} categories")
    return categorized 