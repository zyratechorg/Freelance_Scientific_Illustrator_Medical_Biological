import os
import re

def sync_navigation(directory):
    for filename in os.listdir(directory):
        if filename.endswith(".html"):
            filepath = os.path.join(directory, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # 1. Update Desktop Nav
            # We'll replace the entire <nav> content to be sure
            desktop_nav_pattern = r'(<nav class="hidden md:flex items-center gap-8 font-medium">)(.*?)(</nav>)'
            
            nav_items = [
                ("index.html", "Home"),
                ("about.html", "About"),
                ("services.html", "Services"),
                ("blog.html", "Blog"),
                ("contact.html", "Contact"),
                ("login.html", "Login")
            ]

            def desktop_replacement(match):
                prefix = match.group(1)
                suffix = match.group(3)
                links = []
                for href, label in nav_items:
                    active_class = " active" if filename == href else ""
                    links.append(f'                <a href="{href}" class="nav-link-effect{active_class} transition">{label}</a>')
                return prefix + "\n" + "\n".join(links) + "\n            " + suffix

            new_content = re.sub(desktop_nav_pattern, desktop_replacement, content, flags=re.DOTALL)

            # 2. Update Mobile Nav
            mobile_nav_pattern = r'(<div id="mobile-menu"[^>]*>)(.*?)(</div>)'
            
            def mobile_replacement(match):
                prefix = match.group(1)
                suffix = match.group(3)
                links = []
                for href, label in nav_items:
                    active_class = " active" if filename == href else ""
                    links.append(f'            <a href="{href}" class="nav-link-effect{active_class} transition">{label}</a>')
                return prefix + "\n" + "\n".join(links) + "\n        " + suffix

            new_content = re.sub(mobile_nav_pattern, mobile_replacement, new_content, flags=re.DOTALL)

            if new_content != content:
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Synced nav in {filename}")

if __name__ == "__main__":
    pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological\pages"
    sync_navigation(pages_dir)
