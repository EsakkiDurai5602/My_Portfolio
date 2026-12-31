import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../handler.mjs';

process.env.RESUME_BUCKET_NAME = 'esakki-portfolio-resume-347347684472';
process.env.RESUME_OBJECT_KEY = 'resume/Esakki_Durai_Resume.pdf';
process.env.RESUME_DOWNLOAD_FILENAME = 'Esakki_Durai_Resume.pdf';
process.env.PRESIGNED_URL_TTL_SECONDS = '60';
process.env.ALLOWED_ORIGINS = 'https://esakkidurai5602.github.io,http://localhost:5173';

function makeEvent(method = 'GET') {
  return {
    requestContext: { requestId: 'resume-req-1', http: { method } },
    headers: { origin: 'https://esakkidurai5602.github.io' },
  };
}

describe('resume-download-handler', () => {
  it('issues 60-second presigned PDF download URL with attachment disposition', async () => {
    let signedCommand = null;
    let signedOpts = null;
    const handler = createHandler({
      s3Client: {
        async send() {
          return { ContentLength: 72450, ContentType: 'application/pdf' };
        },
      },
      async signUrl(_client, cmd, opts) {
        signedCommand = cmd;
        signedOpts = opts;
        return 'https://esakki-portfolio-resume-347347684472.s3.ap-southeast-2.amazonaws.com/resume/Esakki_Durai_Resume.pdf?X-Amz-Expires=60';
      },
    });

    const res = await handler(makeEvent('GET'));
    assert.equal(res.statusCode, 200);
    const json = JSON.parse(res.body);
    assert.equal(json.success, true);
    assert.equal(json.filename, 'Esakki_Durai_Resume.pdf');
    assert.equal(json.contentType, 'application/pdf');
    assert.equal(json.sizeBytes, 72450);
    assert.equal(json.expiresInSeconds, 60);
    assert.equal(signedOpts.expiresIn, 60);
    assert.equal(signedCommand.input.ResponseContentType, 'application/pdf');
    assert.equal(
      signedCommand.input.ResponseContentDisposition,
      'attachment; filename="Esakki_Durai_Resume.pdf"'
    );
    assert.equal(res.headers['Cache-Control'], 'no-store');
    assert.equal(res.headers['Access-Control-Allow-Origin'], 'https://esakkidurai5602.github.io');
  });

  it('returns 404 cleanly when resume PDF is missing from S3', async () => {
    const err = new Error('Not found');
    err.name = 'NotFound';
    err.$metadata = { httpStatusCode: 404 };
    const handler = createHandler({
      s3Client: { async send() { throw err; } },
    });

    const res = await handler(makeEvent('GET'));
    assert.equal(res.statusCode, 404);
    assert.equal(JSON.parse(res.body).success, false);
  });

  it('returns 405 for non-GET methods', async () => {
    const handler = createHandler({ s3Client: { async send() { return {}; } } });
    const res = await handler(makeEvent('POST'));
    assert.equal(res.statusCode, 405);
  });

  it('returns 204 for OPTIONS preflight with CORS headers', async () => {
    const handler = createHandler({ s3Client: { async send() { return {}; } } });
    const res = await handler(makeEvent('OPTIONS'));
    assert.equal(res.statusCode, 204);
    assert.equal(res.headers['Access-Control-Allow-Origin'], 'https://esakkidurai5602.github.io');
  });
});
