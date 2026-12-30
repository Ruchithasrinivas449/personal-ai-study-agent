param(
    [string]$OutputDirectory = "$PSScriptRoot\backups",
    [string]$ComposeFile = "$PSScriptRoot\docker-compose.yml"
)

New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$file = Join-Path $OutputDirectory "study-agent-$timestamp.sql"

docker compose -f $ComposeFile exec -T postgres pg_dump -U study_agent -d study_agent > $file
if ($LASTEXITCODE -ne 0) {
    Remove-Item -LiteralPath $file -ErrorAction SilentlyContinue
    throw "PostgreSQL backup failed."
}

Write-Host "Backup created: $file"
