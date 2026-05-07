import os

def fix_navigation(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Fix 1: Change Mobile Menu to fixed positioning to prevent layout shifts
    old_mobile_menu = 'id="mobile-menu" class="hidden absolute top-0 left-0 w-full h-screen'
    new_mobile_menu = 'id="mobile-menu" class="hidden fixed top-0 left-0 w-full h-screen'
    content = content.replace(old_mobile_menu, new_mobile_menu)
    
    # Fix 2: Remove redundant closing div tag before </header>
    content = content.replace('        </div>\n        </div>\n    </header>', '        </div>\n    </header>')
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

pages_dir = r'c:\Users\prasa\OneDrive\Desktop\SF\May website 2026\Freelance_Scientific_Illustrator_Medical_Biological\pages'
for filename in os.listdir(pages_dir):
    if filename.endswith('.html'):
        fix_navigation(os.path.join(pages_dir, filename))

print("Navigation cleanup completed across all pages.")
