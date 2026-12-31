param(
  [Parameter(Mandatory = $true)]
  [string]$ApiBaseUrl
)

$ErrorActionPreference = 'Stop'
$base = $ApiBaseUrl.TrimEnd('/')

Write-Host "=== 1. GET /resume ===" -ForegroundColor Cyan
try {
  $res = Invoke-WebRequest -Uri "$base/resume" -Method Get -UseBasicParsing -Headers @{ Origin = 'https://esakkidurai5602.github.io' }
  Write-Host "Status: $($res.StatusCode)"
  Write-Host $res.Content
} catch {
  $resp = $_.Exception.Response
  if ($resp) {
    $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
    Write-Host "Status: $([int]$resp.StatusCode) Body: $($reader.ReadToEnd())"
  } else {
    Write-Host "Error: $($_.Exception.Message)"
  }
}

Write-Host "=== 2. POST /contact (validation check - empty fields) ===" -ForegroundColor Cyan
try {
  Invoke-WebRequest -Uri "$base/contact" -Method Post -ContentType 'application/json' -Body '{}' -UseBasicParsing -Headers @{ Origin = 'https://esakkidurai5602.github.io' }
} catch {
  $resp = $_.Exception.Response
  if ($resp) {
    $reader = New-Object System.IO.StreamReader($resp.GetResponseStream())
    Write-Host "Expected 400 -> Status: $([int]$resp.StatusCode) Body: $($reader.ReadToEnd())"
  }
}

Write-Host "=== 3. POST /contact (honeypot silent drop check) ===" -ForegroundColor Cyan
$spamBody = @{ name='Bot Test'; email='bot@example.com'; subject='Spam'; message='This is a honeypot verification check.'; website='http://spam.test' } | ConvertTo-Json
$spamRes = Invoke-WebRequest -Uri "$base/contact" -Method Post -ContentType 'application/json' -Body $spamBody -UseBasicParsing -Headers @{ Origin = 'https://esakkidurai5602.github.io' }
Write-Host "Honeypot Status: $($spamRes.StatusCode) Body: $($spamRes.Content)"
