import re

with open('app/src/sections/Navigation.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

def replacer(match):
    val = match.group(1)
    route = '/' if val == 'home' else f'/{val}'
    return f"navigate('{route}')"

content = re.sub(r"onNavigate\('([^']+)'\)", replacer, content)
content = re.sub(r"onNavigate\?", "navigate", content)

with open('app/src/sections/Navigation.tsx', 'w', encoding='utf-8') as f:
    f.write(content)
