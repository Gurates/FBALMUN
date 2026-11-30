import { handleApplicationRequest } from '../../server/application-api';

// Modern Netlify Functions format: required for code-based rate limiting.
export default async (request: Request): Promise<Response> => {
  const headers: Record<string, string | undefined> = {};
  request.headers.forEach((value, key) => { headers[key.toLowerCase()] = value; });
  headers.host ??= new URL(request.url).host;
  const body = request.method === 'POST' ? await request.text() : '';
  const result = await handleApplicationRequest(request.method, headers, body, process.env);
  return new Response(request.method === 'HEAD' ? null : result.body, { status: result.statusCode, headers: result.headers });
};

export const config = {
  path: '/api/applications',
  // Netlify answers 429 before the function runs once one visitor (IP) passes
  // 10 requests a minute. Students on one school network share an IP, so keep
  // this generous enough for a class applying together.
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
