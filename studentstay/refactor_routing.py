import os
import re

directories = ['app/src/pages', 'app/src/sections', 'app/src/components']

def process_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    original = content

    # Standard replacement for onNavigate('property') -> navigate('/property')
    def replacer(match):
        val = match.group(1)
        route = '/' if val == 'home' else f'/{val}'
        return f"navigate('{route}')"

    content = re.sub(r"onNavigate\('([^']+)'\)", replacer, content)

    # Note: adding useNavigate import if navigate is used but not imported
    if "navigate('/" in content and "useNavigate" not in content:
        # insert import below react
        if "react-router-dom" in content:
            content = re.sub(r"import \{([^}]+)\} from 'react-router-dom';", r"import {\1, useNavigate} from 'react-router-dom';", content)
        else:
            content = "import { useNavigate } from 'react-router-dom';\n" + content
            
    # Also we need to inject `const navigate = useNavigate();` if we added the import
    if "const navigate = useNavigate();" not in content and "navigate('/" in content:
        # inject inside the component function
        content = re.sub(r"(export function [A-Za-z0-9_]+\([^)]*\) \{)", r"\1\n  const navigate = useNavigate();", content)

    if content != original:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Updated {filepath}")

for d in directories:
    if os.path.exists(d):
        for filename in os.listdir(d):
            if filename.endswith(".tsx"):
                process_file(os.path.join(d, filename))
