# Bulk replace hardcoded old theme colors with the new FRESH theme colors
$basePath = "c:\Users\HP\WebstormProjects\studentstay\app\src"

$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx", "*.ts", "*.html", "*.css" | Where-Object { 
    $_.FullName -notmatch "node_modules"
}

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $original = $content
    
    # Replace old cream background (#FFEAE5) with new Fresh cream (#EFE9E1)
    $content = $content -replace '#FFEAE5', '#EFE9E1'
    
    # Replace old burnt orange accent (#DD3C0F) with new Sage Green (#6E8658) if hardcoded
    $content = $content -replace '#DD3C0F', '#6E8658'
    
    # Replace old dark brown (#1A1212, #3d2e2a) with new Deep Burgundy/Brown (#290907)
    $content = $content -replace '#3d2e2a', '#290907'
    $content = $content -replace '#1A1212', '#290907'

    if ($content -ne $original) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Updated: $($file.Name)"
    }
}

Write-Host "Color replacement done!"
