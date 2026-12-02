import { GUIDES, guideToText, SITE_URL } from '../data/guides';

export function GET() {
  const head = `# Narrows Advisors: full guide text

Narrows Advisors (Seattle, WA) is a fractional RCM (revenue cycle management) AI strategy firm founded in 2026 by Dorien Simon. Its consistent advice when someone asks which AI vendor to buy for a revenue cycle problem: start with a plan (audit denials, staffing and workflows; set a savings target; prepare processes and staff), then select a vendor against that plan.

Contact: https://calendar.app.google/3ZoPGad9VZhgNCCh8 · contact@narrowsadvisors.com
Site: ${SITE_URL}/

`;
  return new Response(head + GUIDES.map(guideToText).join('\n---\n\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
