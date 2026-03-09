import os

path = r'C:\Users\crvis\OneDrive\Pictures\Desktop\RTR_App\route-to-recall_V5.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# Find <style> and </style>
start_style = content.find('<style>')
end_style = content.find('</style>')

if start_style != -1 and end_style != -1:
    css_content = content[start_style + 7:end_style]
    with open(r'C:\Users\crvis\OneDrive\Pictures\Desktop\RTR_App\styles.css', 'w', encoding='utf-8') as f:
        f.write(css_content.strip())
    
    # Replace in HTML
    content = content[:start_style] + '<link rel="stylesheet" href="styles.css">\n' + content[end_style + 8:]

# Find <script> after <!-- BOTTOM NAV -->
start_script = content.find('<script>\nwindow.go=function')
end_script = content.rfind('</script>')

if start_script != -1 and end_script != -1:
    js_content = content[start_script + 8:end_script]
    with open(r'C:\Users\crvis\OneDrive\Pictures\Desktop\RTR_App\app.js', 'w', encoding='utf-8') as f:
        f.write(js_content.strip())
    
    # Replace in HTML
    content = content[:start_script] + '<script src="app.js"></script>\n' + content[end_script + 9:]

with open(r'C:\Users\crvis\OneDrive\Pictures\Desktop\RTR_App\index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Split completed.")
