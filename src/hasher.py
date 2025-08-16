import hashlib
import os
import mimetypes
from src.logger import logger

def hash_file(path, block_size=65536):
    """
    Generate SHA-256 hash for the given file or folder.
    For files: hash file content.
    For directories: hash concatenated hashes of files inside.
    """
    if os.path.isfile(path):
        return hash_file_content(path, block_size)
    elif os.path.isdir(path):
        return hash_directory(path, block_size)
    else:
        logger.warning(f"Path is neither file nor directory: {path}")
        return None

def hash_file_content(file_path, block_size=65536):
    hasher = hashlib.sha256()
    try:
        with open(file_path, 'rb') as f:
            while chunk := f.read(block_size):
                hasher.update(chunk)
        return hasher.hexdigest()
    except Exception as e:
        logger.error(f"Error hashing file {file_path}: {e}")
        return None

def hash_directory(directory_path, block_size=65536):
    """
    Hash directory by hashing all files inside it recursively.
    Combine all file hashes in sorted order.
    """
    hashes = []
    for root, dirs, files in os.walk(directory_path):
        for name in sorted(files):
            file_path = os.path.join(root, name)
            file_hash = hash_file_content(file_path, block_size)
            if file_hash:
                hashes.append(file_hash)
    if not hashes:
        # empty folder, hash its path string instead
        return hashlib.sha256(directory_path.encode()).hexdigest()
    combined = ''.join(hashes)
    return hashlib.sha256(combined.encode()).hexdigest()

def extract_text_content(file_path):
    """
    Extract text content from various file types.
    Returns the text content as a string, or None if extraction fails.
    """
    try:
        # Get file extension and mime type
        file_ext = os.path.splitext(file_path)[1].lower()
        mime_type, _ = mimetypes.guess_type(file_path)
        
        # Handle different file types
        if file_ext in ['.txt', '.md', '.py', '.js', '.html', '.css', '.json', '.xml', '.csv']:
            # Plain text files - read as UTF-8
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    return f.read()
            except UnicodeDecodeError:
                # Try with different encoding
                with open(file_path, 'r', encoding='latin-1') as f:
                    return f.read()
        
        elif file_ext in ['.pdf']:
            # PDF files - extract text (basic implementation)
            # In a real implementation, you'd use PyPDF2 or pdfplumber
            try:
                with open(file_path, 'rb') as f:
                    content = f.read()
                    # Simple text extraction from PDF (basic)
                    # This is a simplified version - real implementation would use proper PDF parsing
                    text_content = content.decode('utf-8', errors='ignore')
                    # Remove binary data and keep only printable text
                    text_content = ''.join(char for char in text_content if char.isprintable() or char.isspace())
                    return text_content.strip()
            except:
                return None
        
        elif file_ext in ['.docx', '.doc']:
            # Word documents - extract text (basic implementation)
            # In a real implementation, you'd use python-docx
            try:
                with open(file_path, 'rb') as f:
                    content = f.read()
                    # Simple text extraction from DOCX (basic)
                    # This is a simplified version - real implementation would use proper DOCX parsing
                    text_content = content.decode('utf-8', errors='ignore')
                    # Remove binary data and keep only printable text
                    text_content = ''.join(char for char in text_content if char.isprintable() or char.isspace())
                    return text_content.strip()
            except:
                return None
        
        elif mime_type and mime_type.startswith('text/'):
            # Generic text files
            try:
                with open(file_path, 'r', encoding='utf-8') as f:
                    return f.read()
            except UnicodeDecodeError:
                with open(file_path, 'r', encoding='latin-1') as f:
                    return f.read()
        
        else:
            # For other file types, try to extract any readable text
            try:
                with open(file_path, 'rb') as f:
                    content = f.read()
                    # Try to decode as text
                    text_content = content.decode('utf-8', errors='ignore')
                    # Keep only printable characters
                    text_content = ''.join(char for char in text_content if char.isprintable() or char.isspace())
                    return text_content.strip() if text_content.strip() else None
            except:
                return None
                
    except Exception as e:
        logger.error(f"Error extracting text from {file_path}: {e}")
        return None

def hash_text_content(text_content):
    """
    Generate hash for text content.
    """
    if not text_content:
        return None
    return hashlib.sha256(text_content.encode('utf-8')).hexdigest()

def compare_file_content(file1, file2, block_size=65536):
    """
    Compare actual content of two files.
    Returns True if files have identical content, False otherwise.
    """
    try:
        # Check file sizes first (quick check)
        size1 = os.path.getsize(file1)
        size2 = os.path.getsize(file2)
        if size1 != size2:
            return False
        
        # Compare content byte by byte
        with open(file1, 'rb') as f1, open(file2, 'rb') as f2:
            while True:
                chunk1 = f1.read(block_size)
                chunk2 = f2.read(block_size)
                
                if chunk1 != chunk2:
                    return False
                
                if not chunk1:  # End of file
                    break
        
        return True
    except Exception as e:
        logger.error(f"Error comparing files {file1} and {file2}: {e}")
        return False

def compare_text_content(file1, file2):
    """
    Compare text content of two files.
    Returns True if files have identical text content, False otherwise.
    """
    try:
        # Extract text content from both files
        text1 = extract_text_content(file1)
        text2 = extract_text_content(file2)
        
        # If either file has no extractable text, fall back to binary comparison
        if text1 is None or text2 is None:
            return compare_file_content(file1, file2)
        
        # Compare text content
        return text1.strip() == text2.strip()
    except Exception as e:
        logger.error(f"Error comparing text content of {file1} and {file2}: {e}")
        return False

def compare_directory_content(dir1, dir2):
    """
    Compare content of two directories recursively.
    Returns True if directories have identical content, False otherwise.
    """
    try:
        # Get all files in both directories
        files1 = set()
        files2 = set()
        
        for root, dirs, files in os.walk(dir1):
            for file in files:
                rel_path = os.path.relpath(os.path.join(root, file), dir1)
                files1.add(rel_path)
        
        for root, dirs, files in os.walk(dir2):
            for file in files:
                rel_path = os.path.relpath(os.path.join(root, file), dir2)
                files2.add(rel_path)
        
        # Check if file sets are identical
        if files1 != files2:
            return False
        
        # Compare content of each file
        for rel_path in files1:
            file1 = os.path.join(dir1, rel_path)
            file2 = os.path.join(dir2, rel_path)
            
            if not compare_file_content(file1, file2):
                return False
        
        return True
    except Exception as e:
        logger.error(f"Error comparing directories {dir1} and {dir2}: {e}")
        return False

def find_duplicates_with_content_verification(app_paths):
    """
    Two-step duplicate detection with text content support:
    Test Case 1: Compare hash codes
    Test Case 2: Compare actual content (binary + text)
    """
    logger.info("Starting two-step duplicate detection with text content support...")
    
    # Step 1: Generate hashes and group by hash
    hash_map = {}
    for app in app_paths:
        h = hash_file(app)
        if h:
            hash_map.setdefault(h, []).append(app)
    
    # Step 2: Verify content for groups with multiple files
    verified_duplicates = {}
    
    for hash_val, paths in hash_map.items():
        if len(paths) > 1:
            # Multiple files with same hash - need content verification
            logger.info(f"Hash collision detected for hash {hash_val[:16]}... with {len(paths)} files")
            
            # Group files by actual content
            content_groups = []
            processed = set()
            
            for i, path1 in enumerate(paths):
                if path1 in processed:
                    continue
                
                current_group = [path1]
                processed.add(path1)
                
                # Compare with remaining files
                for path2 in paths[i+1:]:
                    if path2 in processed:
                        continue
                    
                    # Test Case 2: Compare actual content (binary + text)
                    if os.path.isfile(path1) and os.path.isfile(path2):
                        # First try binary comparison
                        if compare_file_content(path1, path2):
                            current_group.append(path2)
                            processed.add(path2)
                        # If binary comparison fails, try text content comparison
                        elif compare_text_content(path1, path2):
                            current_group.append(path2)
                            processed.add(path2)
                            logger.info(f"Text content match found between {path1} and {path2}")
                    elif os.path.isdir(path1) and os.path.isdir(path2):
                        if compare_directory_content(path1, path2):
                            current_group.append(path2)
                            processed.add(path2)
                
                # Only add groups with actual duplicates
                if len(current_group) > 1:
                    content_groups.append(current_group)
            
            # Add verified duplicate groups
            for group in content_groups:
                group_hash = f"{hash_val}_{len(verified_duplicates)}"
                verified_duplicates[group_hash] = group
    
    # Step 3: Additional text-based duplicate detection for files with different hashes
    logger.info("Performing additional text-based duplicate detection...")
    
    # Group files by text content hash
    text_hash_map = {}
    for app in app_paths:
        if os.path.isfile(app):
            text_content = extract_text_content(app)
            if text_content:
                text_hash = hash_text_content(text_content)
                if text_hash:
                    text_hash_map.setdefault(text_hash, []).append(app)
    
    # Find text-based duplicates
    for text_hash, paths in text_hash_map.items():
        if len(paths) > 1:
            # Check if these files are already in verified duplicates
            already_processed = set()
            for group in verified_duplicates.values():
                already_processed.update(group)
            
            # Find files not already processed
            new_duplicates = [p for p in paths if p not in already_processed]
            
            if len(new_duplicates) > 1:
                # Verify text content matches
                verified_text_group = [new_duplicates[0]]
                for path in new_duplicates[1:]:
                    if compare_text_content(new_duplicates[0], path):
                        verified_text_group.append(path)
                
                if len(verified_text_group) > 1:
                    group_hash = f"text_{text_hash[:16]}_{len(verified_duplicates)}"
                    verified_duplicates[group_hash] = verified_text_group
                    logger.info(f"Found text-based duplicates: {verified_text_group}")
    
    logger.info(f"Found {len(verified_duplicates)} verified duplicate groups after content verification")
    return verified_duplicates 