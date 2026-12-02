# Copies the two sample sites into buildish-site/public/demo/<slug>/index.html (originals untouched), adding:
# noindex (fictional businesses must not rank for real searches) and a small "Concept site by build.ish" pill.
import io, os
SRC = r'C:\Users\Jay\OneDrive\Documents\dental website'
DST = r'C:\Users\Jay\OneDrive\Documents\buildish-site\public\demo'
SITES = [
    ('muskaan-dental', os.path.join(SRC, 'index.html'), 'muskaan-dental-studio'),
    ('sanjeevani-hospital', os.path.join(SRC, 'hospital website', 'index.html'), 'sanjeevani-hospital'),
]
HEAD = '<meta name="robots" content="noindex, nofollow" />\n'
PILL = '''
<!-- build.ish: this is a concept website, not a real clinic -->
<a href="https://buildish.in/work/{work}/" class="bi-concept" target="_blank" rel="noopener" aria-label="Concept website designed by build.ish. Not a real clinic. See the case study.">
  <span class="bi-dot" aria-hidden="true"></span><span>Concept site by <b>build.ish</b> · not a real clinic</span>
</a>
<style>
  .bi-concept { position: fixed; left: 12px; bottom: 12px; z-index: 2147483000; display: inline-flex; align-items: center; gap: 8px;
    padding: 8px 12px 8px 10px; border-radius: 999px; background: #151f2a; color: #f5f2ea; text-decoration: none;
    font: 500 12px/1.2 system-ui, -apple-system, "Segoe UI", sans-serif; letter-spacing: .01em; box-shadow: 0 8px 24px -8px rgba(0,0,0,.45); }
  .bi-concept b { font-weight: 700; color: #fff; }
  .bi-concept:hover b { text-decoration: underline; text-decoration-color: #6ce406; text-underline-offset: 3px; }
  .bi-concept:focus-visible { outline: 2px solid #6ce406; outline-offset: 2px; }
  .bi-dot { width: 8px; height: 8px; border-radius: 50%; background: #6ce406; flex-shrink: 0; }
  /* Phones: sit above the demos' sticky bottom bars (e.g. the hospital's Emergency / Book buttons). */
  @media (max-width: 900px) { .bi-concept { bottom: 84px; left: 10px; padding: 7px 11px 7px 9px; font-size: 11px; } }
  @media print { .bi-concept { display: none; } }
</style>
'''
for slug, src, work in SITES:  # folder under /demo/, source file, case-study slug under /work/
    html = io.open(src, encoding='utf-8').read()
    assert '</head>' in html and '</body>' in html, src
    html = html.replace('</head>', HEAD + '</head>', 1)
    i = html.rfind('</body>')
    html = html[:i] + PILL.replace('{work}', work) + html[i:]
    os.makedirs(os.path.join(DST, slug), exist_ok=True)
    io.open(os.path.join(DST, slug, 'index.html'), 'w', encoding='utf-8').write(html)
    print(slug, len(html))
