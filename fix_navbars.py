import glob, re

files = glob.glob('d:/chuẩn CTTN/*.html')

for filepath in files:
    if 'quanly.html' in filepath:
        continue
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Update home.css link to home.css?v=64
    content = re.sub(r'href=["\']home\.css(?:\?v=\d+)?["\']', 'href="home.css?v=64"', content)
    
    # 2. Replace page-header class with page-banner
    content = re.sub(r'class=["\']page-header["\']', 'class="page-banner"', content)
    content = re.sub(r'<header class=["\']page-header["\']>', '<header class="page-banner">', content)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print('Unified page-banner class across html files')
