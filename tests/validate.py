"""Static link and ID validation. Run from repository root: python tests/validate.py"""
from pathlib import Path
from html.parser import HTMLParser
class Checker(HTMLParser):
    def __init__(self,path):
        super().__init__()
        self.path=path
        self.ids=set()
        self.links=[]
        self.errors=[]
    def handle_starttag(self,tag,attrs):
        attrs=dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids:
                self.errors.append('duplicate id '+attrs['id'])
            self.ids.add(attrs['id'])
        for key in ('href','src'):
            if key in attrs:
                self.links.append(attrs[key])
    def check(self):
        self.feed(self.path.read_text(encoding='utf-8'))
        for link in self.links:
            if link.startswith('#'):
                if link[1:] not in self.ids:
                    self.errors.append('missing anchor '+link)
            elif '://' not in link:
                if not (self.path.parent/link).exists():
                    self.errors.append('broken link '+link)
        return self.errors

for path in Path('dist').rglob('*.html'):
    checker=Checker(path)
    errors=checker.check()
    assert not errors,(path,errors)
    print('PASS',path)
