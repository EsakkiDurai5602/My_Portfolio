# Esakki Durai Portfolio — AWS Serverless Backend

Two completely **independent** AWS Lambda services behind a shared Amazon API Gateway HTTP API, defined as Infrastructure as Code with AWS SAM.

## Architecture

```text
Portfolio Frontend (GitHub Pages: https://esakkidurai5602.github.io/My_Portfolio/)
        │
        ├── POST /contact ──► API Gateway HTTP API (CORS + Throttling)
        │                          └── Lambda: esakki-portfolio-contact-handler (Node.js 22 ARM64)
        │                                  ├── Own IAM Role (ses:SendEmail scoped to verified identity)
        │                                  ├── Own CloudWatch Log Group (14d retention) & Alarm
        │                                  └── Amazon SES ──► esakkidurai5600@gmail.com (Reply-To: visitor)
        │
        └── GET  /resume  ──► API Gateway HTTP API (CORS + Throttling)
                                   └── Lambda: esakki-portfolio-resume-handler (Node.js 22 ARM64)
                                           ├── Own IAM Role (s3:GetObject on exact PDF key only)
                                           ├── Own CloudWatch Log Group (14d retention) & Alarm
                                           └── Private Amazon S3 (BlockPublicAccess, AES256, HTTPS-only)
                                                   └── 60s Presigned URL ──► Esakki_Durai_Resume.pdf
```

## Independent Services

| Service | Directory | Lambda Function | Route | IAM Scope |
| :--- | :--- | :--- | :--- | :--- |
| **Contact Email** | `contact-service/` | `esakki-portfolio-contact-handler` | `POST /contact` | `ses:SendEmail`, `ses:SendRawEmail` on verified identities + own log group |
| **Resume Download** | `resume-service/` | `esakki-portfolio-resume-handler` | `GET /resume` | `s3:GetObject` on `resume/Esakki_Durai_Resume.pdf` only + own log group |

## Security Controls

- Zero hardcoded AWS credentials or secrets anywhere in the repository or frontend bundle.
- Separate least-privilege IAM execution roles for each Lambda function.
- Private S3 bucket with all 4 `BlockPublicAccess` settings enabled, `BucketOwnerEnforced`, `AES256` encryption, versioning enabled, and HTTPS-only bucket policy.
- Restricted CORS (`https://esakkidurai5602.github.io`, `http://localhost:5173`) — no wildcard `*`.
- Route-level API Gateway throttling (`POST /contact`: 2 req/s, burst 5; `GET /resume`: 5 req/s, burst 10).
- Server-side validation, CRLF header-injection stripping, HTML escaping, 16 KB body limit, `Content-Type` enforcement, hidden honeypot + timing heuristic, warm-instance per-IP rate limiting, and duplicate-submission fingerprinting.
- CloudWatch operational logging omits private contact message body contents.

## SES Sandbox Notice

Your SES account in `ap-southeast-2` is currently in **sandbox mode** (`ProductionAccessEnabled: false`, 200 emails/day, 1 email/sec). Because `esakkidurai5600@gmail.com` is already verified as an SES identity, contact form submissions sent **from** `esakkidurai5600@gmail.com` **to** `esakkidurai5600@gmail.com` with the visitor's email set as `Reply-To` work immediately without needing production access.

If you ever want to send automated confirmation emails *to arbitrary unverified visitor email addresses*, request SES production access in the AWS Console (`Amazon SES → Account dashboard → Request production access`).

## Commands

```powershell
# Run unit tests independently
npm test --prefix contact-service
npm test --prefix resume-service

# Validate, build, and deploy the full SAM stack
./scripts/deploy.ps1

# Upload or update your latest resume PDF securely (no Lambda redeploy required!)
./scripts/upload-resume.ps1 -PdfPath "C:\path\to\Esakki_Durai_Resume.pdf"

# Run smoke tests against deployed API Gateway
./scripts/smoke-test.ps1 -ApiBaseUrl "https://<api-id>.execute-api.ap-southeast-2.amazonaws.com"
```

## Independent Service Updates & Rollback

- **Update only the contact handler:** Modify `contact-service/`, run `npm test --prefix contact-service`, build & update just `esakki-portfolio-contact-handler` (or deploy via SAM; `resume-service` remains untouched).
- **Update only the resume PDF:** Run `./scripts/upload-resume.ps1 -PdfPath <path>`. S3 versioning keeps previous versions for instant rollback.
- **Update only the resume handler:** Modify `resume-service/`, run `npm test --prefix resume-service`, and deploy without touching `contact-service`.
- **Rollback:** Use S3 object version restore for the resume PDF, or `aws lambda update-function-code` / `sam deploy` from a previous git commit for either function independently.

## Cost Estimate (Low Portfolio Traffic, `ap-southeast-2`)

Estimated **$0.00 – $0.25 / month** under normal portfolio traffic (~1k–10k requests/month):
- **API Gateway HTTP API:** ~$1.00 / million requests (Free Tier eligible: 1M/mo for first 12 months).
- **AWS Lambda (Node.js 22 ARM64, 256 MB):** Free Tier covers 1M requests + 400,000 GB-s/month perpetually.
- **Amazon S3:** Single small PDF (<1 MB) + few hundred GETs ≈ <$0.01/month.
- **Amazon SES:** $0.10 / 1,000 emails (tiny portfolio volume ≈ ~$0.00–$0.02/month).
- **CloudWatch Logs (14-day retention) & 2 Alarms:** Free Tier covers 5 GB logs + 10 alarms/month.
- No EC2, no NAT Gateway, no VPC, no RDS, no CloudFront.
