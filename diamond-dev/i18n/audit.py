"""Static source audit; not a browser or full dynamic-string coverage metric."""
from html.parser import HTMLParser
from pathlib import Path
import json, re, subprocess
ROOT = Path(__file__).resolve().parent.parent
PAGES = ['index.html','soul-weapon.html','black-orb/index.html','combat-lab/index.html','feather-growth/index.html','academy/index.html','promotion-navigation.html','feedback.html']
class UIParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.skip = 0
        self.entries = set()
    def collect(self, value):
        if value and re.search(r'[가-힣]', value):
            self.entries.add(value.strip())
    def handle_starttag(self, tag, attrs):
        if tag in ('script', 'style'):
            self.skip += 1
        if not self.skip:
            for k,v in attrs:
                if k in ('title','aria-label','placeholder','alt'):
                    self.collect(v)
    def handle_endtag(self, tag):
        if tag in ('script', 'style'):
            self.skip = max(0,self.skip-1)
    def handle_data(self, data):
        if not self.skip:
            self.collect(data)
pages = {}
for f in PAGES:
    p = UIParser()
    p.feed((ROOT/f).read_text(encoding='utf-8'))
    pages[f] = sorted(p.entries)
js = "const m=require(process.argv[1]);const p=JSON.parse(require('fs').readFileSync(0,'utf8'));for(const [f,a] of Object.entries(p)){const u=a.filter(s=>/[가-힣]/.test(m.translateKo(s)));console.log(JSON.stringify({page:f,total:a.length,translated:a.length-u.length,remaining:u}));}"
result = subprocess.run(['node','-e',js,str(ROOT/'i18n/runtime.js')], input=json.dumps(pages,ensure_ascii=False),text=True,check=True,capture_output=True)
for line in result.stdout.splitlines():
    print(line)
