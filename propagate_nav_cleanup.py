import os
import re

def remove_nav_items(directory):
    for filename in os.listdir(directory):
        if filename.endswith(".html"):
            filepath = os.path.join(directory, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # 1. Remove Home 2 link from desktop and mobile nav
            # Pattern matches <a href="home-2.html" ...>Home 2</a> and any surrounding whitespace in a list or nav
            content = re.sub(r'\s*<a href="home-2.html".*?>Home 2</a>', '', content, flags=re.IGNORECASE)
            
            # 2. Remove Hire Me button
            # Pattern matches the specific Hire Me button structure
            content = re.sub(r'\s*<a href="contact.html"[^>]*?>\s*Hire Me\s*</a>', '', content, flags=re.IGNORECASE | re.DOTALL)

            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Updated nav in {filename}")

if __name__ == "__main__":
    pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological\pages"
    remove_nav_items(pages_dir)
    
    # Also handle the root index.html if it exists (though usually it's in /pages/ as per previous context)
    root_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological"
    remove_nav_items(root_dir)
