import os
import re

def update_footer_about(directory):
    for filename in os.listdir(directory):
        if filename.endswith(".html"):
            filepath = os.path.join(directory, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # Identify if this is the about page for the active class
            is_active = (filename == "about.html")
            active_class = " active" if is_active else ""

            # Pattern to find the About Us link in the footer
            # Looking for <li><a href="about.html" ...>About Us</a></li>
            pattern = r'<li><a href="about\.html"[^>]*>About Us</a></li>'
            replacement = f'<li><a href="about.html" class="footer-link-effect{active_class}">About</a></li>'
            
            new_content = re.sub(pattern, replacement, content)
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Updated footer About link in {filename}")

if __name__ == "__main__":
    pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological\pages"
    update_footer_about(pages_dir)
