param(
  [string]$Region = 'ap-southeast-2',
  [string]$StackName = 'esakki-portfolio-serverless'
)

$ErrorActionPreference = 'Stop'
$ServiceDir = Split-Path -Parent $PSScriptRoot
Push-Location $ServiceDir

try {
  Write-Host '1. Verifying AWS identity...' -ForegroundColor Cyan
  aws sts get-caller-identity --region $Region | Out-Host

  Write-Host '2. Installing independent service dependencies...' -ForegroundColor Cyan
  npm ci --prefix contact-service
  if ($LASTEXITCODE -ne 0) { npm install --prefix contact-service }
  npm ci --prefix resume-service
  if ($LASTEXITCODE -ne 0) { npm install --prefix resume-service }

  Write-Host '3. Running independent service unit tests...' -ForegroundColor Cyan
  npm test --prefix contact-service
  if ($LASTEXITCODE -ne 0) { throw 'Contact service unit tests failed.' }
  npm test --prefix resume-service
  if ($LASTEXITCODE -ne 0) { throw 'Resume service unit tests failed.' }

  Write-Host '4. Validating and building SAM template...' -ForegroundColor Cyan
  sam validate --template-file template.yaml --region $Region --lint
  if ($LASTEXITCODE -ne 0) { throw 'SAM validation failed.' }

  sam build --template-file template.yaml
  if ($LASTEXITCODE -ne 0) { throw 'SAM build failed.' }

  Write-Host "5. Deploying stack $StackName to $Region..." -ForegroundColor Cyan
  sam deploy --stack-name $StackName --region $Region --capabilities CAPABILITY_NAMED_IAM --resolve-s3 --no-confirm-changeset
  if ($LASTEXITCODE -ne 0) { throw 'SAM deploy failed.' }

  Write-Host '6. Stack Outputs:' -ForegroundColor Green
  aws cloudformation describe-stacks --stack-name $StackName --region $Region --query 'Stacks[0].Outputs[].{Key:OutputKey,Value:OutputValue}' --output table
} finally {
  Pop-Location
}
