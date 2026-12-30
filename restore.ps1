param(
    [Parameter(Mandatory=$true)]
    [string]$BackupFile,
    [string]$ComposeFile = "$PSScriptRoot\docker-compose.yml"
)

if (-not (Test-Path -LiteralPath $BackupFile)) {
    throw "Backup file not found: $BackupFile"
}

docker compose -f $ComposeFile exec -T postgres psql -U study_agent -d study_agent < $BackupFile
if ($LASTEXITCODE -ne 0) {
    throw "PostgreSQL restore failed."
}

Write-Host "Restore complete."
