
import os
import re

def test_links():
    base_dir = "/Users/kelleyhill/Desktop/abbvie-website-clone"
    pages = [f for f in os.listdir(base_dir) if f.endswith(".html")]
    
    # Links we expect to find in the footer (standardized via shared.js)
    expected_links = [
        "who-we-are.html",
        "science.html",
        "join-us.html",
        "mailto:info@caraomics.ai",
        "privacy.html",
        "terms.html",
        "https://www.linkedin.com/company/caraomics-ai/"
    ]
    
    results = {}
    
    for page in pages:
        path = os.path.join(base_dir, page)
        with open(path, 'r') as f:
            content = f.read()
            
        # Check for footer placeholder
        has_footer_placeholder = '<div id="siteFooter"></div>' in content
        # Check for shared.js inclusion
        has_shared_js = '<script src="shared.js"></script>' in content
        
        results[page] = {
            "has_footer_placeholder": has_footer_placeholder,
            "has_shared_js": has_shared_js
        }

    # Also check shared.js itself
    with open(os.path.join(base_dir, "shared.js"), 'r') as f:
        shared_content = f.read()
        
    found_in_shared = []
    for link in expected_links:
        if link in shared_content:
            found_in_shared.append(link)
    
    print(f"Verified shared.js contains: {found_in_shared}")
    print(f"Page results: {results}")

if __name__ == "__main__":
    test_links()
