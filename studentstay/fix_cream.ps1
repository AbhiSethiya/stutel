$basePath = "c:\Users\HP\WebstormProjects\studentstay\app\src"

$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx" | Where-Object { 
    $_.FullName -notmatch "node_modules"
}

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $original = $content
    
    $content = $content -replace 'bg-cream-100', 'bg-wine-100'
    $content = $content -replace 'text-cream-100', 'text-wine-100'
    $content = $content -replace 'text-cream-300', 'text-wine-300'
    $content = $content -replace 'text-cream-400', 'text-wine-400'
    
    if ($content -ne $original) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Fixed cream -> wine map in: $($file.Name)"
    }
}
Write-Host "Done!"
