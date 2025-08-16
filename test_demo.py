#!/usr/bin/env python3
"""
Test script for Duplicate Application Manager
This script demonstrates the functionality with the test_demo directory.
"""

import os
from src.file_scanner import scan_directory
from src.hasher import find_duplicates_with_content_verification
from src.categorizer import load_rules, categorize_apps

def test_duplicate_detection():
    """Test the duplicate detection functionality"""
    print("=== Testing Two-Step Duplicate Detection ===")
    
    # Scan the test directory
    test_dir = "test_demo"
    if not os.path.exists(test_dir):
        print(f"Error: {test_dir} directory not found!")
        return
    
    apps = scan_directory(test_dir)
    print(f"Found {len(apps)} items in {test_dir}")
    
    # Use two-step duplicate detection with content verification
    duplicates = find_duplicates_with_content_verification(apps)
    print(f"Found {len(duplicates)} verified duplicate groups:")
    
    for i, (hash_val, paths) in enumerate(duplicates.items(), 1):
        print(f"\nGroup {i} (Hash: {hash_val[:16]}...):")
        for path in paths:
            print(f"  - {path}")
    
    return apps, duplicates

def test_categorization(apps):
    """Test the categorization functionality"""
    print("\n=== Testing Categorization ===")
    
    # Load rules and categorize
    rules = load_rules("config/rules.json")
    categorized = categorize_apps(apps, rules)
    
    print("Categorized applications:")
    for category, app_list in categorized.items():
        print(f"\n{category} ({len(app_list)} items):")
        for app in app_list:
            print(f"  - {app}")

def main():
    """Main test function"""
    print("Duplicate Application Manager - Test Demo")
    print("=" * 50)
    
    # Test duplicate detection
    apps, duplicates = test_duplicate_detection()
    
    # Test categorization
    test_categorization(apps)
    
    print("\n" + "=" * 50)
    print("Test completed! You can also test via the web interface:")
    print("1. Run: python app.py")
    print("2. Open: http://127.0.0.1:5000/")
    print("3. Enter path: D:\\duplicate_app_manager\\test_demo")
    print("4. Click 'Scan' to see the results")
    print("\nNote: Now using two-step detection (hash + content verification)")

if __name__ == "__main__":
    main() 