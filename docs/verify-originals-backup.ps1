# Checks that a backup of the original Steam artwork matches the copy committed in this repository.
# It only reads files. It never moves, changes or deletes anything.
#
# Usage, from the repository folder in PowerShell:
#   powershell -ExecutionPolicy Bypass -File docs\verify-originals-backup.ps1 -Backup "D:\Backups\MM_steamCapsules"
param(
  [Parameter(Mandatory = $true)][string]$Backup,
  [string]$Manifest = (Join-Path $PSScriptRoot 'MM_steamCapsules.sha256')
)
$ok = 0; $bad = @()
foreach ($line in Get-Content -LiteralPath $Manifest -Encoding UTF8) {
  if (-not $line.Trim()) { continue }
  $expected = $line.Substring(0, 64)
  $relative = $line.Substring(66)
  $file = Join-Path $Backup ($relative -replace '/', '\')
  if (-not (Test-Path -LiteralPath $file)) { $bad += "MISSING  $relative"; continue }
  $actual = (Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash.ToLower()
  if ($actual -ne $expected) { $bad += "CHANGED  $relative" } else { $ok++ }
}
Write-Host "$ok files match the manifest."
if ($bad.Count) { $bad | ForEach-Object { Write-Host $_ }; Write-Host 'The backup is NOT complete. Do not remove the folder from the repository yet.'; exit 1 }
Write-Host 'The backup is complete and identical to the committed originals.'
