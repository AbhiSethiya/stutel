$basePath = "c:\Users\HP\WebstormProjects\studentstay\app\src"
$files = Get-ChildItem -Path $basePath -Recurse -Include "*.tsx","*.ts"
foreach ($file in $files) {
    if ($file.Extension -match "\.tsx$|\.ts$") {
        $content = Get-Content $file.FullName -Raw
        if ($content -match "India") {
            $newContent = $content -replace "\bIndia\b", "Indore"
            $newContent = $newContent -replace "\bIndian\b", "Indore"
            Set-Content -Path $file.FullName -Value $newContent -NoNewline
            Write-Host "Replaced India references in: " $file.Name
        }
    }
}
Write-Host "Global India -> Indore replacement complete!"
