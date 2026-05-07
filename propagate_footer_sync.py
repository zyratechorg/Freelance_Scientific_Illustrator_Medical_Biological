import os
import re

def sync_footer_links(directory):
    for filename in os.listdir(directory):
        if filename.endswith(".html"):
            filepath = os.path.join(directory, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # Define active states for footer links
            links = {
                "index.html": "Home 1",
                "home-2.html": "Home 2",
                "about.html": "About",
                "blog.html": "Blog",
                "contact.html": "Contact",
                "pricing.html": "Pricing"
            }

            # Find the Quick Links section
            # We want to replace the entire <ul> contents to be safe and consistent
            pattern = r'(<h4[^>]*>Quick Links</h4>\s*<ul[^>]*>)(.*?)(</ul>)'
            
            def replacement_func(match):
                prefix = match.group(1)
                suffix = match.group(3)
                
                new_links = []
                for href, label in links.items():
                    is_active = (filename == href)
                    active_class = " active" if is_active else ""
                    new_links.append(f'                    <li><a href="{href}" class="footer-link-effect{active_class}">{label}</a></li>')
                
                return prefix + "\n" + "\n".join(new_links) + "\n                " + suffix

            new_content = re.sub(pattern, replacement_func, content, flags=re.DOTALL)
            
            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Synced footer links in {filename}")

if __name__ == "__main__":
    pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological\pages"
    sync_footer_links(pages_dir)
