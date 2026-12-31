param(
  [Parameter(Mandatory = $true)]
  [string]$PdfPath,
  [string]$BucketName = 'esakki-portfolio-resume-347347684472',
  [string]$ObjectKey = 'resume/Esakki_Durai_Resume.pdf',
  [string]$Region = 'ap-southeast-2'
)

$ErrorActionPreference = 'Stop'

if (-not (Test-Path -LiteralPath $PdfPath)) {
  throw "File not found: $PdfPath"
}

$bytes = [System.IO.File]::ReadAllBytes((Resolve-Path -LiteralPath $PdfPath))
if ($bytes.Length -lt 5) {
  throw 'File is too small to be a valid PDF.'
}

$magic = [System.Text.Encoding]::ASCII.GetString($bytes[0..4])
if ($magic -ne '%PDF-') {
  throw "Magic header check failed ($magic). Refusing to upload non-PDF file."
}

Write-Host "Validated PDF header (%PDF-), size=$($bytes.Length) bytes." -ForegroundColor Cyan
Write-Host "Uploading to s3://$BucketName/$ObjectKey (private, SSE-S3 AES256)..." -ForegroundColor Cyan

aws s3api put-object `
  --region $Region `
  --bucket $BucketName `
  --key $ObjectKey `
  --body "$PdfPath" `
  --content-type 'application/pdf' `
  --content-disposition 'attachment; filename="Esakki_Durai_Resume.pdf"' `
  --server-side-encryption AES256 | Out-Host

Write-Host 'Verifying uploaded object metadata...' -ForegroundColor Cyan
aws s3api head-object `
  --region $Region `
  --bucket $BucketName `
  --key $ObjectKey `
  --query '{ContentType:ContentType,ContentLength:ContentLength,ContentDisposition:ContentDisposition,ServerSideEncryption:ServerSideEncryption,VersionId:VersionId,LastModified:LastModified}' `
  --output table

Write-Host 'Done! The bucket remains 100% private.' -ForegroundColor Green
