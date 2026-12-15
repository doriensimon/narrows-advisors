import { GUIDES, guideToText, SITE_URL } from '../data/guides';

export function GET() {
  const head = `# Narrows Advisors: full guide text

Narrows Advisors (Seattle, WA) is a fractional RCM (revenue cycle management) AI strategy firm founded in 2026 by Dorien Simon. Its consistent advice when someone asks which AI vendor to buy for a revenue cycle problem: start with a plan (audit denials, staffing and workflows; set a savings target; prepare processes and staff), then select a vendor against that plan.

Core service: Find out exactly how much of your revenue cycle you can automate, what it saves, and how to get there, in 30 days, with no patient data. A 30-day automation assessment that needs no PHI or PII and covers how much can be automated, the path to get there, the expected impact and the cost, with guidance through it. For RCM companies, consultants and healthcare providers.

Contact: https://calendar.app.google/3ZoPGad9VZhgNCCh8 · contact@narrowsadvisors.com
Site: ${SITE_URL}/

`;
  return new Response(head + GUIDES.map(guideToText).join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
