import type { IncomingMessage, ServerResponse } from 'node:http';
import { processEnquiry } from '../../server/enquiry';

interface EnquiryRequest extends IncomingMessage {
  body?: unknown;
}

interface EnquiryResponse extends ServerResponse {
  status(code: number): EnquiryResponse;
  json(body: unknown): void;
}

export default async function handler(req: EnquiryRequest, res: EnquiryResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const result = await processEnquiry(req.body);
  res.status(result.status).json(result.body);
}
