$basePath = "c:\Users\HP\WebstormProjects\studentstay\app\src"

$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx" | Where-Object { 
    $_.FullName -notmatch "node_modules"
}

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $original = $content
    
    # 1. Fix "bg-gold-500 hover:bg-gold-600 text-black" -> we need string replace
    $content = $content -replace 'bg-gold-500 hover:bg-gold-600 text-black', 'bg-gold-500 hover:bg-gold-600 text-cream-100'
    
    # 2. Fix "bg-gold-500 text-black"
    $content = $content -replace 'bg-gold-500 text-black', 'bg-gold-500 text-cream-100'

    # 3. Fix "hover:bg-gold-500 hover:text-white" -> "hover:bg-gold-500 hover:text-cream-100"
    $content = $content -replace 'hover:bg-gold-500 hover:text-white', 'hover:bg-gold-500 hover:text-cream-100'

    # 4. Fix Footer.tsx placeholders
    $content = $content -replace 'placeholder-white/40', 'placeholder-wine-900/40'
    $content = $content -replace 'placeholder-white/50', 'placeholder-wine-900/50'

    # 5. Fix tabs in PropertyDetail
    $content = $content -replace 'data-\[state=active\]:bg-gold-500 data-\[state=active\]:text-black', 'data-[state=active]:bg-gold-500 data-[state=active]:text-cream-100'

    # 6. Any other instances where text-black is right next to a bg color
    $content = $content -replace 'bg-white text-black', 'bg-cream-100 text-wine-900'

    if ($content -ne $original) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Fixed contrast in: $($file.Name)"
    }
}

Write-Host "Contrast fixes complete!"
