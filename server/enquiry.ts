export interface EnquirySubmission {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  teamSize: string;
  primaryFocus: string;
  notes: string;
}

export class EnquiryEmailConfigurationError extends Error {
  constructor() {
    super('Email service configuration is missing');
    this.name = 'EnquiryEmailConfigurationError';
  }
}

export function validateEnquiry(input: unknown):
  | { success: true; enquiry: EnquirySubmission }
  | { success: false; error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { success: false, error: 'Please provide valid enquiry details.' };
  }

  const body = input as Record<string, unknown>;
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const companyName = typeof body.companyName === 'string' ? body.companyName.trim() : '';
  const notes = typeof body.notes === 'string' ? body.notes.trim() : '';
  const teamSize = typeof body.teamSize === 'string' ? body.teamSize.trim() : '';
  const primaryFocus = typeof body.primaryFocus === 'string' ? body.primaryFocus.trim() : '';
  const phoneDigits = phone.replace(/\D/g, '');

  if (!fullName || fullName.length > 120) {
    return { success: false, error: 'Please enter a name of 120 characters or fewer.' };
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: 'Please enter a valid email address.' };
  }
  if (!/^[+()\d.\-\s]+$/.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    return { success: false, error: 'Please enter a valid phone number.' };
  }
  if (!companyName || companyName.length > 160) {
    return { success: false, error: 'Please enter a company name of 160 characters or fewer.' };
  }
  if (!notes || notes.length > 3000) {
    return { success: false, error: 'Please enter an enquiry message of 3,000 characters or fewer.' };
  }
  if (teamSize && !['1-10', '11-50', '51-200', '201+'].includes(teamSize)) {
    return { success: false, error: 'Please select a valid team size.' };
  }
  if (primaryFocus && !['rollups', 'pods', 'goals', 'security'].includes(primaryFocus)) {
    return { success: false, error: 'Please select a valid focus area.' };
  }

  return {
    success: true,
    enquiry: { fullName, email, phone, companyName, teamSize, primaryFocus, notes },
  };
}

export async function sendEnquiryEmail(
  enquiry: EnquirySubmission,
  fetcher: typeof fetch = fetch
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.NOTIFICATIONS_FROM_EMAIL?.trim();

  if (!apiKey || !from) {
    throw new EnquiryEmailConfigurationError();
  }

  const text = [
    'New enquiry submitted on getastrav.com',
    '',
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Company: ${enquiry.companyName}`,
    `Team size: ${enquiry.teamSize || 'Not provided'}`,
    `Primary focus: ${enquiry.primaryFocus || 'Not provided'}`,
    '',
    'Enquiry message:',
    enquiry.notes,
  ].join('\n');

  const response = await fetcher('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: ['info@getastrav.com'],
      reply_to: enquiry.email,
      subject: 'New Astrav website enquiry',
      text,
    }),
  });

  if (!response.ok) {
    throw new Error(`Email provider rejected enquiry (HTTP ${response.status})`);
  }
}

export async function processEnquiry(input: unknown): Promise<{
  status: number;
  body: { success: true } | { error: string };
}> {
  const validation = validateEnquiry(input);
  if (!validation.success) {
    return { status: 400, body: { error: validation.error } };
  }

  try {
    await sendEnquiryEmail(validation.enquiry);
    return { status: 200, body: { success: true } };
  } catch (error) {
    console.error('[Astrav Server Error - enquiry]:', error);
    return {
      status: error instanceof EnquiryEmailConfigurationError ? 503 : 502,
      body: { error: 'We could not send your enquiry right now. Please try again shortly.' },
    };
  }
}
