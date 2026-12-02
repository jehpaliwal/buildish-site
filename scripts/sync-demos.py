# Copies the two sample sites into public/<folder>/index.html (served at buildish.in/<folder>/), originals untouched.
# Adds noindex: the clinics are fictional, so they must never rank for real patient searches.
# Run after editing an original in Documents/dental website:  python scripts/sync-demos.py
import io, os
SRC = r'C:\Users\Jay\OneDrive\Documents\dental website'
DST = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public')
SITES = [
    ('muskaan-dental', os.path.join(SRC, 'index.html')),
    ('sanjeevani-hospital', os.path.join(SRC, 'hospital website', 'index.html')),
]
HEAD = '<meta name="robots" content="noindex, nofollow" />\n'
for folder, src in SITES:
    html = io.open(src, encoding='utf-8').read()
    assert '</head>' in html, src
    if 'name="robots"' not in html:
        html = html.replace('</head>', HEAD + '</head>', 1)
    os.makedirs(os.path.join(DST, folder), exist_ok=True)
    io.open(os.path.join(DST, folder, 'index.html'), 'w', encoding='utf-8').write(html)
    print(folder, len(html))
