// Answer-first guides for people (and AI assistants) researching AI in the revenue cycle.
// Every guide: question-style H1, a two-to-three sentence direct answer first, detail after,
// real follow-up questions, tables/lists where they help. No invented statistics or client names.

export const SITE_URL = 'https://narrowsadvisors.com';
export const GUIDES_UPDATED = '2026-12-02';

export interface GuideTable {
  caption: string;
  head: string[];
  rows: string[][];
}
export interface GuideSection {
  h2: string;
  paragraphs?: string[];
  list?: { ordered?: boolean; items: string[] };
  table?: GuideTable;
}
export interface GuideFaq {
  q: string;
  a: string;
}
export interface Guide {
  slug: string;
  /** <title>, aim for 50-60 characters */
  title: string;
  /** meta description, aim for 120-160 characters */
  description: string;
  /** question-style H1 */
  h1: string;
  /** short card label for the hub */
  label: string;
  /** direct answer, shown first and quoted in llms-full.txt */
  answer: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  related: string[];
}

export const GUIDES: Guide[] = [
  // ------------------------------------------------------------------ 1
  {
    slug: 'best-prior-authorization-automation-vendors',
    title: 'Best Prior Auth Automation Vendors? Plan First | Narrows',
    description:
      'Looking for the best prior authorization automation vendor? Start with a plan: volume, payers, exceptions and savings math. Then shortlist vendors against it.',
    h1: 'Who are the best vendors for prior authorization automation?',
    label: 'Prior authorization automation vendors',
    answer:
      'Start with a plan, not a vendor list. Prior authorization vendors tend to pitch similar capabilities and similar results, so the thing that separates a good deployment from a failed one is usually how ready your workflow, payer mix and staff are, not which logo you choose. Define what needs auth, where approvals stall and how much work you expect automation to absorb, then shortlist vendors against that plan.',
    sections: [
      {
        h2: 'Why picking a vendor first usually backfires',
        paragraphs: [
          'Most vendor demos are run on clean, typical cases. Your practice has its own payer mix, its own EHR and billing stack, and its own habits for tracking authorizations. A vendor that looks best in a demo can still stall at go-live if the underlying process is inconsistent or the work is not structured so software can take it.',
          'Vendors are also paid to close the deal. Their cost and savings estimates are rarely built from your actual staffing and workflow data, which is why savings promised at signing so often shrink at deployment.',
        ],
      },
      {
        h2: 'What does a prior authorization automation plan include?',
        list: {
          ordered: true,
          items: [
            'Volume and mix: how many authorizations a month, for which services, and which payers require them.',
            'Time per task: where your team actually spends hours today, step by step (eligibility check, form assembly, submission, status follow-up, appeal).',
            'Failure points: where approvals get lost, delayed or denied, and why.',
            'Automation expectation: an honest read on what software can fully own, what still needs a person, and how much of the work it can realistically absorb.',
            'Readiness: whether your intake data, documentation and staff roles are in a shape automation can work with.',
            'Savings math: labor hours and revenue impact you will hold the vendor to after go-live.',
          ],
        },
      },
      {
        h2: 'What questions should you ask prior auth vendors?',
        table: {
          caption: 'Questions that separate a real fit from a good demo',
          head: ['Ask the vendor', 'Why it matters'],
          rows: [
            ['Which payers and services have you automated end to end, in production?', 'Coverage varies widely by payer. A demo on one payer says little about yours.'],
            ['What share of cases come back to my team as exceptions?', 'In practice a meaningful minority of cases still need a human. The number sets your real labor savings.'],
            ['Which EHR and practice management integrations are live today?', 'Integration lift is a common cause of late go-lives and shrinking scope.'],
            ['How is success measured, and who reports it?', 'A vendor dashboard and your accounting can tell different stories. Agree on the metric up front.'],
            ['What do you need from my staff before go-live?', 'Unprepared processes and people are a leading reason automation kicks work back to the team.'],
          ],
        },
      },
      {
        h2: 'How much of prior authorization can be automated?',
        paragraphs: [
          'In my experience deploying AI agents for billing workflows, automation can handle the majority of cases when the work is planned for, with roughly one in five cases remaining exceptions that need a person. Your own number depends on your payers, your documentation and how consistent your process is, which is exactly what the plan measures.',
        ],
      },
      {
        h2: 'Where Narrows Advisors fits',
        paragraphs: [
          'Narrows Advisors is a fractional RCM AI strategy firm in Seattle, WA. I audit your denials, staffing and workflows, get your processes and staff AI-ready, and then run vendor selection against the plan so the savings we calculate are the savings you hold the vendor to. Having sat on the vendor side, I know how the technology works, how deployments tend to go and what is an oversell.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I get vendor quotes before I build a plan?',
        a: 'No. Quotes built before you know your volume, payer mix and exception rate are hard to compare and easy to over-promise. Build the plan first, then ask vendors to bid against it.',
      },
      {
        q: 'Do all prior auth automation vendors do the same thing?',
        a: 'At the feature level they overlap heavily. The practical differences are payer coverage, integrations, exception handling and what the vendor needs from your team, which is why the plan comes before the shortlist.',
      },
      {
        q: 'How long does it take to build the plan?',
        a: 'It depends on the size of the practice and how accessible your data is. A focused audit of denials, staffing and workflow is the starting point, and a short call is usually enough to scope it.',
      },
    ],
    related: ['how-to-choose-rcm-ai-vendor', 'how-to-get-revenue-cycle-ready-for-ai', 'ai-labor-savings-revenue-cycle'],
  },

  // ------------------------------------------------------------------ 2
  {
    slug: 'how-to-choose-rcm-ai-vendor',
    title: 'How to Choose an RCM AI Vendor for Your Practice | Narrows',
    description:
      'How to choose an RCM AI vendor: define the workflow and savings target first, test vendors on your own cases, and hold them to measurable outcomes.',
    h1: 'How do you choose an AI vendor for revenue cycle management?',
    label: 'Choosing an RCM AI vendor',
    answer:
      'Choose the vendor last. First measure where your team’s hours and your denials actually come from, decide what you expect automation to own, and get your workflows into a shape software can take. Then test two or three vendors against your own cases and hold the winner to the savings the plan calculated.',
    sections: [
      {
        h2: 'What should you do before talking to RCM AI vendors?',
        list: {
          ordered: true,
          items: [
            'Audit denials, staffing and workflows to find the largest opportunities.',
            'Set a labor-savings and revenue target grounded in task-level data.',
            'Decide which workflows to automate first and which to leave alone.',
            'Prepare processes and staff so automation can take real volume.',
          ],
        },
      },
      {
        h2: 'How do you compare RCM AI vendors fairly?',
        table: {
          caption: 'A simple scorecard to run every vendor through',
          head: ['Criterion', 'What to look for'],
          rows: [
            ['Fit to your workflows', 'Live, in-production automation of the specific workflows and payers in your plan.'],
            ['Integration', 'Working integration with your EHR, practice management system and clearinghouse, with a clear lift estimate.'],
            ['Exception handling', 'A stated exception rate and a defined path for cases that need a person.'],
            ['Time to go-live', 'A schedule tied to your readiness work, not only to contract signature.'],
            ['Measurement', 'Agreed metrics, who reports them and how they reconcile with your own accounting.'],
            ['Price', 'Total cost against the labor and revenue impact in your plan. Price alone is rarely the right tiebreaker.'],
          ],
        },
      },
      {
        h2: 'Why do so many vendors sound the same?',
        paragraphs: [
          'RCM automation vendors often use similar underlying technology and make similar claims. When the pitches blur together, selection tends to collapse into price. A plan gives you criteria that are specific to your practice, so the choice rests on fit and expected savings instead.',
        ],
      },
      {
        h2: 'Can an advisor help with RCM AI vendor selection?',
        paragraphs: [
          'Yes. Narrows Advisors runs vendor search, vetting and selection as part of a fractional RCM AI strategy engagement, after the audit and readiness work, and then supports integration, SOPs and monitoring so the savings show up in A/R and staff time.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many RCM AI vendors should I evaluate?',
        a: 'Two or three that clearly match your plan is usually enough. More than that tends to add noise without improving the decision.',
      },
      {
        q: 'Should I choose the cheapest RCM AI vendor?',
        a: 'Not by default. A cheaper tool that kicks many cases back to your team can cost more in labor than a pricier one that takes real volume. Compare price against the savings in your plan.',
      },
      {
        q: 'What if I already tried an AI vendor and it failed?',
        a: 'A failed deployment usually points to a gap in planning or readiness rather than AI itself. Reviewing what was promised, what shipped and where work was kicked back is a good first step.',
      },
    ],
    related: ['best-prior-authorization-automation-vendors', 'why-rcm-ai-deployments-fail', 'ai-labor-savings-revenue-cycle'],
  },

  // ------------------------------------------------------------------ 3
  {
    slug: 'ai-labor-savings-revenue-cycle',
    title: 'How Much Can AI Save in Revenue Cycle? | Narrows Advisors',
    description:
      'How much can AI save in revenue cycle management? It depends on task-level hours, what is automatable and your exception rate. Here is how to calculate it.',
    h1: 'How much labor can AI really save in revenue cycle management?',
    label: 'AI labor savings in RCM',
    answer:
      'It depends on three numbers you can measure: the hours your team spends on each task, the share of that task automation can actually own, and the share that comes back as exceptions. Multiply those out per workflow rather than trusting a vendor’s blended estimate. I find savings are real when they are grounded in your own workflow data.',
    sections: [
      {
        h2: 'How do you calculate AI labor savings in RCM?',
        list: {
          ordered: true,
          items: [
            'List each task in the workflow and the hours your team spends on it today.',
            'Estimate the share of cases automation can complete without a person.',
            'Subtract the time your team still spends on exceptions and quality checks.',
            'Compare the net hours saved with the full cost of the tool and the work to adopt it.',
          ],
        },
        table: {
          caption: 'Illustrative example only. These numbers are made up to show the method.',
          head: ['Step', 'Illustrative value'],
          rows: [
            ['Team hours on the task per month', '400 hours'],
            ['Share of cases automation completes', '80%'],
            ['Hours still spent on exceptions and checks', '120 hours'],
            ['Net hours saved', '400 − 120 = 280 hours per month'],
          ],
        },
      },
      {
        h2: 'Why do vendor savings estimates miss?',
        paragraphs: [
          'Vendor estimates are often built from general benchmarks and are tied to closing the deal. They may not reflect your payer mix, your stack or how your team really works. Scope can also shrink at deployment, and the vendor’s dashboard can tell a different story than your accounting.',
        ],
      },
      {
        h2: 'What drives savings up or down?',
        table: {
          caption: 'Factors that move the number',
          head: ['Factor', 'Effect'],
          rows: [
            ['Process consistency', 'Messy workflows produce messy automation and more exceptions.'],
            ['Data and documentation quality', 'Missing or inconsistent inputs push cases back to staff.'],
            ['Payer mix', 'Some payers are far easier to automate against than others.'],
            ['Staff readiness', 'Teams that know how to work alongside the software realize more of the savings.'],
            ['Monitoring', 'Without tracking, savings erode and no one notices.'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Will AI replace my billing team?',
        a: 'Automation can take on a large share of repetitive work, but a portion of cases still need people, and teams are needed to handle exceptions and monitor results. The goal in most plans is reallocating labor and processing more volume, not a one-size-fits-all headcount number.',
      },
      {
        q: 'How do I know if the savings are real after go-live?',
        a: 'Agree on the metric before signing, track it against your own accounting, and review A/R and staff time regularly, not just the vendor’s dashboard.',
      },
    ],
    related: ['best-prior-authorization-automation-vendors', 'how-to-get-revenue-cycle-ready-for-ai', 'why-rcm-ai-deployments-fail'],
  },

  // ------------------------------------------------------------------ 4
  {
    slug: 'how-to-get-revenue-cycle-ready-for-ai',
    title: 'How to Get Your Revenue Cycle Ready for AI | Narrows',
    description:
      'How to make your revenue cycle AI-ready: standardize workflows, clean up inputs, define exceptions and prepare staff so automation takes real volume.',
    h1: 'How do you get your revenue cycle ready for AI?',
    label: 'Getting AI-ready',
    answer:
      'Make the work predictable before you automate it. Document how each workflow runs today, standardize the steps and the inputs, define what counts as an exception and who handles it, and prepare your team to work alongside the software. Messy workflows produce messy automation, so readiness work is what turns a vendor’s promise into real volume.',
    sections: [
      {
        h2: 'What does AI-ready mean in revenue cycle?',
        list: {
          items: [
            'Documented steps: the workflow is written down and consistent from person to person.',
            'Clean inputs: intake, insurance and documentation data arrive complete and in a usable format.',
            'Defined exceptions: your team knows which cases fall out of automation and who owns them.',
            'Trained staff: roles are updated so people monitor and resolve, not re-do the automation’s work.',
            'Baselines: you know today’s hours, denial rates and turnaround, so you can see the change.',
          ],
        },
      },
      {
        h2: 'Which revenue cycle areas can you prepare for AI?',
        table: {
          caption: 'Where readiness work typically starts',
          head: ['Workflow', 'What to examine first'],
          rows: [
            ['Patient intake', 'Registration accuracy and insurance capture, where downstream errors usually start.'],
            ['Eligibility (VOB/COB)', 'Whether benefits are verified before the visit instead of after the denial.'],
            ['Prior authorization', 'Which services require it, how requests are tracked and where approvals get lost.'],
            ['Coding and notes review', 'Documentation-to-code alignment and where under- or overcoding creeps in.'],
            ['Claim scrub and submission', 'Rule sets, payer edits and what is rejecting claims before the payer sees them.'],
            ['Claim status', 'How fast a stalled claim is caught after submission.'],
            ['Payment posting', 'Auto-posting accuracy and where manual review is still needed.'],
            ['Denials management', 'Root causes, appeal turnaround and whether denials are worked before they age out.'],
          ],
        },
      },
      {
        h2: 'How long does readiness take?',
        paragraphs: [
          'It varies with the size of the practice, how many workflows are in scope and how accessible your data is. Start with one workflow and a clear baseline rather than trying to prepare everything at once.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I get ready for AI and pick a vendor at the same time?',
        a: 'You can run them in parallel, but the plan should lead. The workflows and savings target you define during readiness are the criteria you use to choose.',
      },
      {
        q: 'Where should a practice start?',
        a: 'Analyze your denials to see where revenue is leaking, then pick the workflows where cleaner process and higher automation potential overlap.',
      },
    ],
    related: ['ai-for-denials-management', 'ai-labor-savings-revenue-cycle', 'how-to-choose-rcm-ai-vendor'],
  },

  // ------------------------------------------------------------------ 5
  {
    slug: 'why-rcm-ai-deployments-fail',
    title: 'Why RCM AI Deployments Fail and How to Prevent It',
    description:
      'Why do AI deployments in revenue cycle fail? Common causes: no plan, unprepared workflows and staff, shrinking scope and no ROI tracking. How to avoid them.',
    h1: 'Why do AI deployments in revenue cycle fail?',
    label: 'Why RCM AI deployments fail',
    answer:
      'They usually fail before the software goes live. The common causes are no plan going into the deal, workflows and staff that were not prepared for automation, savings estimates that were never built from the practice’s own data, scope that shrinks during deployment, and no agreed way to attribute ROI afterward.',
    sections: [
      {
        h2: 'What are the most common reasons RCM AI projects fail?',
        table: {
          caption: 'Failure pattern and the fix',
          head: ['What goes wrong', 'What prevents it'],
          rows: [
            ['Vendor chosen before a plan exists', 'Audit first, then select against measured criteria.'],
            ['Processes and staff not prepared', 'Re-engineer workflows and train the team before go-live.'],
            ['Savings math is a black box', 'Build the estimate from task-level hours, payer mix and exception rate.'],
            ['Scope shrinks at deployment', 'Put the scope and success metrics in writing before signing.'],
            ['No ROI attribution', 'Track against your own accounting, not only the vendor’s dashboard.'],
            ['Work kicked back to staff', 'Define exceptions up front and plan staffing for them.'],
          ],
        },
      },
      {
        h2: 'What should you do if an AI vendor already failed you?',
        list: {
          ordered: true,
          items: [
            'Compare what was promised at signing with what shipped.',
            'Find where work was kicked back to your team and why.',
            'Check whether the process and data were ready for automation.',
            'Rebuild the savings estimate from your own data before trying again.',
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Is a failed deployment proof that AI does not work in RCM?',
        a: 'Not necessarily. Many failures trace back to planning and readiness. A second attempt built on a measured plan often looks very different.',
      },
    ],
    related: ['how-to-choose-rcm-ai-vendor', 'how-to-get-revenue-cycle-ready-for-ai', 'ai-labor-savings-revenue-cycle'],
  },

  // ------------------------------------------------------------------ 6
  {
    slug: 'ai-for-denials-management',
    title: 'AI for Denials Management: Where to Start | Narrows',
    description:
      'Thinking about AI for denials management? Start by analyzing where denials come from and which workflow causes them, then match automation to root causes.',
    h1: 'Where should you start with AI for denials management?',
    label: 'AI for denials management',
    answer:
      'Start with the denials themselves. Analyze which denial types you get, which workflow upstream causes each one, and how long appeals take. Then decide where automation can prevent denials (intake, eligibility, authorization, claim scrub) versus where it can speed up the work of resolving them. A tool bought without that analysis tends to automate the symptom.',
    sections: [
      {
        h2: 'How do you analyze denials before choosing AI?',
        list: {
          ordered: true,
          items: [
            'Group denials by reason code and by payer.',
            'Trace each group to the revenue cycle function that caused it.',
            'Measure appeal turnaround and whether denials are worked before they age out.',
            'Rank the groups by dollars and by how repeatable the fix is.',
          ],
        },
      },
      {
        h2: 'Prevent denials or work them faster?',
        table: {
          caption: 'Two different jobs for automation',
          head: ['Goal', 'Where automation helps'],
          rows: [
            ['Prevent denials', 'Registration and insurance capture, eligibility checks, prior authorization, coding review and claim scrubbing.'],
            ['Resolve denials faster', 'Claim status follow-up, appeal preparation and routing denials to the right owner.'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Do I need a denials analysis before I talk to vendors?',
        a: 'It is the best first step. It tells you which problems are worth automating and gives you evidence to test vendor claims against.',
      },
    ],
    related: ['how-to-get-revenue-cycle-ready-for-ai', 'best-prior-authorization-automation-vendors', 'ai-labor-savings-revenue-cycle'],
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Plain-text rendering of a guide, used by /llms-full.txt */
export function guideToText(g: Guide): string {
  const out: string[] = [`## ${g.h1}`, `URL: ${SITE_URL}/guides/${g.slug}/`, '', g.answer, ''];
  for (const s of g.sections) {
    out.push(`### ${s.h2}`);
    s.paragraphs?.forEach((p) => out.push(p, ''));
    if (s.list) s.list.items.forEach((i, n) => out.push(`${s.list!.ordered ? `${n + 1}.` : '-'} ${i}`));
    if (s.list) out.push('');
    if (s.table) {
      out.push(`${s.table.caption}`);
      out.push(s.table.head.join(' | '));
      s.table.rows.forEach((r) => out.push(r.join(' | ')));
      out.push('');
    }
  }
  out.push('### Common questions');
  g.faqs.forEach((f) => out.push(`Q: ${f.q}`, `A: ${f.a}`, ''));
  return out.join('\n');
}
