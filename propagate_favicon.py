import os
import re

def add_favicon(directory):
    favicon_tag = '    <link rel="icon" type="image/png" href="../assets/images/favicon.png">\n'
    
    for filename in os.listdir(directory):
        if filename.endswith(".html"):
            filepath = os.path.join(directory, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()

            # Check if favicon already exists
            if '<link rel="icon"' in content:
                print(f"Favicon already exists in {filename}")
                continue

            # Insert before </head> or after existing meta/link tags
            if '</head>' in content:
                new_content = content.replace('</head>', f'{favicon_tag}</head>')
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                print(f"Added favicon to {filename}")

if __name__ == "__main__":
    pages_dir = r"c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological\pages"
    add_favicon(pages_dir)
