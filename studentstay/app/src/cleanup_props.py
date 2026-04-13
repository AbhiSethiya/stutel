import os
import re

files_to_cleanup = [
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\AboutPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\FAQPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\LandlordsPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\PrivacyPolicyPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\TermsPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\LoginPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\SignupPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\UserDashboard.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\LandlordDashboard.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\pages\PropertyDetailPage.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\sections\RoomTypes.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\sections\LocationsCarousel.tsx',
    r'c:\Users\HP\WebstormProjects\studentstay\app\src\sections\Museum.tsx'
]

def cleanup_file(path):
    if not os.path.exists(path):
        print(f"File not found: {path}")
        return
    
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Remove import type { Page } from '../App'
    content = re.sub(r"import type \{ Page \} from '\.\./App';\s*", "", content)
    content = re.sub(r"import type \{ Page \} from '\.\./\.\./App';\s*", "", content) # in case relative nesting differs

    # 2. Remove onNavigate: (page: Page) => void; or similar from interfaces
    content = re.sub(r"\s*onNavigate: \(page: Page\) => void;\s*", "", content)
    content = re.sub(r"\s*onExplore: \(type: string\) => void;\s*", "", content)
    content = re.sub(r"\s*onViewProperties: \(location: string\) => void;\s*", "", content)
    content = re.sub(r"\s*onStartSearch: \(\) => void;\s*", "", content)
    
    # Also handle optional ones
    content = re.sub(r"\s*onNavigate\?: \(page: Page\) => void;\s*", "", content)

    # 3. Remove from destructuring: ({ ..., onNavigate, ... })
    # This regex looks for ({ ...onNavigate... }) and removes just onNavigate and surrounding commas
    content = re.sub(r"(\{\s*[^}]*?),\s*onNavigate\b", r"\1", content)
    content = re.sub(r"(\{\s*)onNavigate\s*,\s*", r"\1", content)
    content = re.sub(r"(\{\s*)onNavigate\s*(\})", r"\1\2", content)
    
    content = re.sub(r"(\{\s*[^}]*?),\s*onExplore\b", r"\1", content)
    content = re.sub(r"(\{\s*)onExplore\s*,\s*", r"\1", content)
    content = re.sub(r"(\{\s*)onExplore\s*(\})", r"\1\2", content)

    content = re.sub(r"(\{\s*[^}]*?),\s*onViewProperties\b", r"\1", content)
    content = re.sub(r"(\{\s*)onViewProperties\s*,\s*", r"\1", content)
    content = re.sub(r"(\{\s*)onViewProperties\s*(\})", r"\1\2", content)

    content = re.sub(r"(\{\s*[^}]*?),\s*onStartSearch\b", r"\1", content)
    content = re.sub(r"(\{\s*)onStartSearch\s*,\s*", r"\1", content)
    content = re.sub(r"(\{\s*)onStartSearch\s*(\})", r"\1\2", content)

    # 4. Remove empty interfaces if they became empty
    content = re.sub(r"interface \w+Props \{\s*\}", "", content)

    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Cleaned up: {path}")

for f in files_to_cleanup:
    cleanup_file(f)
