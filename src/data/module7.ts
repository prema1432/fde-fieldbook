import type { CourseModule } from './types';

export const module7: CourseModule = {
  id: 'forward-deployed-consulting',
  number: 7,
  title: 'Forward Deployed AI Engineering & Client Consulting',
  short: 'FDE & Consulting',
  weeks: '5 weeks',
  description:
    'Take AI into an environment you do not control. Find the real problem, earn access to data, deploy under security rules and leave the client stronger.',
  projectName: 'Run a Full Client Engagement',
  lens: {
    early: 'Practise the conversations now. Shadow a real workflow and write a one-page scope before you touch the model.',
    senior: 'This is your leverage layer. Own the room: scope, architecture defence, unit economics and a handover the client can run without you.',
  },
  story: {
    title: 'హోస్టైల్ రివ్యూ',
    titleEn: 'The hostile architecture review',
    minutes: 2,
    paragraphs: [
      'క్లయింట్ ఆర్కిటెక్చర్ రివ్యూలో ఒక సీనియర్ ఆర్కిటెక్ట్ అడిగాడు: "మీ మోడల్ తప్పు చెప్పితే ఎవరు బాధ్యులు?" అరుణ ముందుగా రిస్క్‌ను అంగీకరించింది. తర్వాత ప్రైసింగ్ మార్పులకు హ్యూమన్ అప్రూవల్ గేట్, 200 గోల్డెన్ కేసుల ఎవాల్, ఆడిట్ లాగ్, రోల్‌బ్యాక్ ప్లాన్ చూపించింది.',
      'PIIని ఎక్స్‌ట్రాక్షన్ దగ్గరే మాస్క్ చేశారు. డేటా రెసిడెన్సీని ఒక పేజీలో వివరించారు. "ఈ ప్రశ్నకు జవాబు నాకు ఇప్పుడు తెలియదు; రేపు టెస్ట్ రిజల్ట్‌తో చెబుతాను" అని చెప్పడం ఆమె బలహీనత కాదు, నమ్మకాన్ని పెంచింది.',
      'చివర్లో ఆమె రన్‌బుక్, శిక్షణ సెషన్లు ఇచ్చి, క్లయింట్ టీమ్‌ను నడిపేలా చేసింది. 30 రోజుల్లో 18 మంది వాడుకున్నారు. టికెట్ పరిష్కార సమయం 22% తగ్గింది.',
    ],
    example:
      'ఎంటర్‌ప్రైజ్ పైలట్: స్కోప్, సెక్యూరిటీ రివ్యూ, హ్యూమన్ అప్రూవల్, 30 రోజుల్లో హ్యాండోవర్ మరియు కొలిచిన ఇంపాక్ట్.',
    gloss:
      'In a hostile review, Aruna accepts the risk first, then shows the approval gate, 200-case eval, audit log and rollback plan. PII is masked at extraction. Saying "I do not know yet, I will test it" builds trust. The handover includes runbooks and training; after 30 days, 18 people use it and resolution time is down 22%.',
  },
  project: {
    name: 'Run a Full Client Engagement',
    brief:
      'Take one realistic client scenario from a vague request to a scoped pilot: discovery notes, data-access plan, deployment shape, security review and handover pack.',
    deliverables: [
      'A one-page PRD-lite with baseline, non-goals and acceptance criteria',
      'A data-flow and deployment diagram with PII, residency and identity decisions',
      'A handover pack: runbook, model card, eval scorecard and 30-day adoption plan',
    ],
    doneWhen: [
      'A client architect can find the answer to “what happens when the model is wrong?” in under a minute',
      'Every success metric has a baseline value and a named data source',
    ],
    angle: {
      early: 'Use a company you know well as the client. Focus on asking good questions and writing a clear scope.',
      senior: 'Run it as a real engagement: stakeholder map, hostile review, commercial trade-offs and a rollout plan with owners.',
    },
  },
  topics: [
    {
      id: 'discovery-scoping',
      title: 'Discovery & Scoping',
      summary:
        'The client names a solution. Your job is to find the problem. Separate the stated ask from the workflow pain, then agree on a narrow scope with a measurable baseline.',
      minutes: 22,
      bullets: [
        'Ask what people do today, where it slows down and what a good week looks like. The first ask is often a symptom.',
        'Qualify the use case: if it needs exact math or fixed rules, use deterministic code. Use an LLM where language or ambiguity is the hard part.',
        'Write non-goals beside goals. Define acceptance criteria and capture a baseline before the pilot starts.',
        'Use lightweight artefacts: PRD-lite for outcomes, SOW for commitment, ADRs for architecture decisions. Name the decision-maker and the sceptic.',
      ],
      terms: [
        { term: 'Stated vs actual problem', def: 'What the client asks for versus the workflow pain behind it.' },
        { term: 'Baseline', def: 'The current measured value of the metric you want to improve.' },
        { term: 'Non-goal', def: 'Something explicitly out of scope for this phase.' },
        { term: 'ADR', def: 'Architecture Decision Record: the context, choice and consequences of a technical decision.' },
      ],
      lens: {
        early: 'Rehearse one discovery call. Ask “show me how you do it today” and stay quiet for ten seconds.',
        senior: 'Negotiate scope with the sponsor. A small pilot with a hard baseline beats a broad roadmap with no decision owner.',
      },
      animation: {
        kind: 'flow',
        title: 'From request to scoped pilot',
        caption: 'A pilot starts with evidence, not a feature list.',
        steps: [
          { label: 'Client ask', detail: '"We want an HR chatbot." That is a solution. Do not start building yet.' },
          { label: 'Shadow work', detail: 'Sit with five HR staff. Watch how questions arrive, who searches and where time is lost.' },
          { label: 'Baseline', detail: 'Measure today: 14 hours a week answering the same 20 policy questions.' },
          { label: 'Pick one use case', detail: 'Choose policy Q&A for the India team. One user group, one document set.' },
          { label: 'Scope contract', detail: 'Acceptance: correct, cited answers on 30 test questions; non-goal: HR case management.' },
          { label: 'Pilot sign-off', detail: 'Sponsor agrees to four weeks, success metric and who reviews the results.' },
        ],
      },
      example: {
        kind: 'choice',
        title: 'What do you ask next?',
        caption: 'The client says: "We want a chatbot for HR policies." Pick your next move.',
        mode: 'options',
        scenarios: [
          {
            label: 'Ask who will use it and what they do today',
            resultTitle: 'Best next move',
            tone: 'good',
            lines: [
              'You learn the real workflow: employees ask HR, HR searches four PDFs and answers in Slack.',
              'The baseline appears: 14 hours a week on repeated questions.',
              'Now you can test whether a grounded Q&A pilot is worth a month of work.',
            ],
          },
          {
            label: 'Agree and start building a chatbot',
            resultTitle: 'Too fast',
            tone: 'bad',
            lines: [
              'You commit to a solution before knowing the user, the documents or the baseline.',
              'You may build for the wrong country, the wrong channel, or a problem a search page already solves.',
            ],
          },
          {
            label: 'Ask for every HR document and a six-month roadmap',
            resultTitle: 'Too broad',
            tone: 'warn',
            lines: [
              'Scope grows before value is proven. Access and security review will take weeks.',
              'A four-week pilot on one document set would answer the key questions sooner.',
            ],
          },
        ],
      },
      playground: {
        title: 'LLM, deterministic or hybrid?',
        brief:
          'Write scopeDecision(useCase) with rules in order: (1) if requiresExactMath → "deterministic"; (2) if hasFixedRules && needsNaturalLanguage → "hybrid"; (3) if hasFixedRules → "deterministic"; (4) otherwise → "llm".',
        entry: 'scopeDecision',
        starter: `function scopeDecision(useCase) {
  // Apply the rules in the exact order from the brief.
  return 'llm';
}`,
        solution: `function scopeDecision(useCase) {
  if (useCase.requiresExactMath) return 'deterministic';
  if (useCase.hasFixedRules && useCase.needsNaturalLanguage) return 'hybrid';
  if (useCase.hasFixedRules) return 'deterministic';
  return 'llm';
}`,
        tests: [
          {
            args: [{ requiresExactMath: true, hasFixedRules: true, needsNaturalLanguage: true }],
            expected: 'deterministic',
            label: 'Exact math is always deterministic in this model',
          },
          {
            args: [{ requiresExactMath: false, hasFixedRules: true, needsNaturalLanguage: true }],
            expected: 'hybrid',
            label: 'Fixed rules plus natural language is hybrid',
          },
          {
            args: [{ requiresExactMath: false, hasFixedRules: true, needsNaturalLanguage: false }],
            expected: 'deterministic',
            label: 'A fixed form with no language need stays code',
          },
          {
            args: [{ requiresExactMath: false, hasFixedRules: false, needsNaturalLanguage: true }],
            expected: 'llm',
            label: 'Open-ended language work fits an LLM',
          },
        ],
        hint: 'Check requiresExactMath first, then the combination hasFixedRules && needsNaturalLanguage.',
      },
      quiz: [
        {
          question: 'The client asks for a “dashboard that predicts which invoices will be late”. What do you do first?',
          options: [
            'Start training a model on all invoice data',
            'Ask who will act on the prediction and what they do today when an invoice is late',
            'Promise 95% accuracy next month',
            'Ask for a six-month budget',
          ],
          answer: 1,
          explanation:
            'Start with the workflow and the decision. A prediction only creates value if someone changes an action based on it.',
        },
        {
          question: 'Which item should appear in a pilot’s written scope?',
          options: [
            'Only the list of technologies',
            'Acceptance criteria, baseline, non-goals and a named reviewer',
            'A promise that the model will never make a mistake',
            'Every possible future feature',
          ],
          answer: 1,
          explanation:
            'A good scope makes success testable and limits the work. Non-goals protect the pilot from scope creep.',
        },
      ],
    },
    {
      id: 'enterprise-data',
      title: 'Enterprise Data Access',
      summary:
        'Client data lives in a twelve-year-old database nobody documented. Read it without breaking it, mask sensitive fields at extraction and make every sync idempotent.',
      minutes: 22,
      bullets: [
        'Use read replicas or change data capture. Do not add analytical queries to the production primary database.',
        'Do schema archaeology: profile row counts, nulls, keys and dependencies. Draw lineage before you trust a column name.',
        'Resolve entities across systems with a rule: exact matches first, then fuzzy candidates for human review. Record confidence.',
        'Mask PII at extraction, not later. Use service accounts with least privilege, handle pagination, respect rate limits and save checkpoints for incremental sync.',
      ],
      terms: [
        { term: 'CDC', def: 'Change Data Capture: streaming inserts, updates and deletes from a database log.' },
        { term: 'Read replica', def: 'A read-only copy of a database used for queries that should not load production.' },
        { term: 'Entity resolution', def: 'Deciding when records from different sources refer to the same real thing.' },
        { term: 'Idempotent sync', def: 'A sync that can run twice without creating duplicates.' },
      ],
      lens: {
        early: 'Learn to inspect a schema and ask what a column means. Never guess what “status = 7” stands for.',
        senior: 'Agree the data contract with the client’s data owner: freshness, ownership, lineage, masking and delete propagation.',
      },
      animation: {
        kind: 'flow',
        title: 'Land data safely',
        caption: 'Read without impact. Mask before storing. Sync with checkpoints.',
        steps: [
          { label: 'Source DB', detail: 'A legacy CRM holds customer records. The primary database is already near its IO limit.' },
          { label: 'Replica / CDC', detail: 'Connect to a read replica or the change log. Never query production for heavy reads.' },
          { label: 'Mask PII', detail: 'Mask email, phone and ID numbers at extraction. The raw value never lands in the pilot store.' },
          { label: 'Resolve', detail: 'Exact matches merge automatically. Fuzzy matches wait for human review with a confidence score.' },
          { label: 'Land', detail: 'Write clean, typed records with source, timestamp and a stable key.' },
          { label: 'Sync', detail: 'Save the cursor. Next run pulls only new or changed rows, idempotently.' },
        ],
      },
      example: {
        kind: 'entity',
        title: 'Entity resolution lab',
        caption: 'Five records, two real people. Run the matcher to see why confidence matters.',
        records: [
          { name: 'Ravi K.', email: 'ravi.k@acme.in' },
          { name: 'Ravi Kumar', email: 'ravi.k@acme.in' },
          { name: 'R. Kumar', email: 'rkumar@acme.in' },
          { name: 'Priya S.', email: 'priya.s@acme.in' },
          { name: 'Priya Sharma', email: 'priya.sharma@acme.in' },
        ],
      },
      playground: {
        title: 'Deduplicate customer records',
        brief:
          'Write mergeRecords(records). Each record is { name, email }. Group records by normalized email (trim and lowercase). Return an object mapping each normalized email to an array of original names in input order.',
        entry: 'mergeRecords',
        starter: `function mergeRecords(records) {
  // Group names by email.trim().toLowerCase().
  return {};
}`,
        solution: `function mergeRecords(records) {
  const groups = {};
  for (const record of records) {
    const key = record.email.trim().toLowerCase();
    if (!groups[key]) groups[key] = [];
    groups[key].push(record.name);
  }
  return groups;
}`,
        tests: [
          {
            args: [[
              { name: 'Ravi K.', email: ' Ravi.K@acme.in ' },
              { name: 'Ravi Kumar', email: 'ravi.k@acme.in' },
              { name: 'Priya S.', email: 'priya.s@acme.in' },
            ]],
            expected: {
              'ravi.k@acme.in': ['Ravi K.', 'Ravi Kumar'],
              'priya.s@acme.in': ['Priya S.'],
            },
            label: 'Emails match after trimming and lowercasing',
          },
          {
            args: [[{ name: 'A', email: 'X@Y.com' }, { name: 'B', email: 'b@y.com' }]],
            expected: { 'x@y.com': ['A'], 'b@y.com': ['B'] },
            label: 'Different emails stay in separate groups',
          },
          { args: [[]], expected: {}, label: 'No records produce an empty object' },
        ],
        hint: 'Normalize the email before using it as a key. Push names in the order you see them.',
      },
      quiz: [
        {
          question: 'Why mask PII during extraction instead of inside the LLM prompt?',
          options: [
            'It makes the vector search faster',
            'The raw sensitive value never reaches your storage, logs or model provider',
            'It removes the need for access control',
            'It improves embedding quality',
          ],
          answer: 1,
          explanation:
            'Minimise data at the earliest boundary. If raw PII never lands, it cannot leak from a log, backup or prompt trace.',
        },
        {
          question: 'What makes a nightly sync idempotent?',
          options: [
            'Running it only once',
            'Using stable keys and upserts so a rerun updates the same records instead of duplicating them',
            'Deleting the target table first',
            'Increasing the batch size',
          ],
          answer: 1,
          explanation:
            'A retried job must be safe. Stable keys plus upserts and a saved checkpoint let you rerun without duplicates or data loss.',
        },
      ],
    },
    {
      id: 'enterprise-deploy',
      title: 'Deploy in the Client’s World',
      summary:
        'You rarely deploy on your own cloud account. You deploy inside the client’s network, identity system and procurement rules. Model the unit economics before someone else does.',
      minutes: 22,
      bullets: [
        'Place the model to match the data: hosted API for low-risk data, private endpoint or in-tenant deployment for regulated data, air-gapped inference only when required.',
        'Use the client’s identity provider. SSO through SAML or OIDC, map groups to roles, and enforce per-tenant data separation in retrieval and logs.',
        'Size for throughput and concurrency, not just demo latency. Vector search at ten million documents is an infrastructure decision.',
        'Build a cost model with the CTO: requests, tokens, cache hit rate, GPU utilisation and cost per resolved task. Compare it with the value of the workflow.',
      ],
      terms: [
        { term: 'VPC', def: 'A private network boundary inside a cloud account.' },
        { term: 'OIDC', def: 'An identity layer that lets applications verify users through a trusted provider.' },
        { term: 'Multi-tenant isolation', def: 'Keeping each client’s data, logs and access separate in a shared system.' },
        { term: 'Unit economics', def: 'Revenue or value minus cost for one unit of work, such as one resolved ticket.' },
      ],
      lens: {
        early: 'Learn the questions: where does data live, who logs in, and what does one answer cost?',
        senior: 'Lead the trade-off conversation. Hosted versus self-hosted is a risk, quality and volume decision, not a preference.',
      },
      animation: {
        kind: 'flow',
        title: 'Choose the deployment shape',
        caption: 'Data rules come first. Then identity, placement and cost.',
        steps: [
          { label: 'Classify data', detail: 'Customer records and pricing: confidential, no public model training. Region: India.' },
          { label: 'Network zone', detail: 'Deploy inside the client VPC with a private endpoint to the model provider.' },
          { label: 'Identity', detail: 'SSO through the client IdP. OIDC groups map to viewer, analyst and admin roles.' },
          { label: 'Model placement', detail: 'Hosted model through a private link, or in-tenant open model if policy forbids egress.' },
          { label: 'Sizing', detail: 'Estimate peak concurrency, tokens per minute and vector index size at 10M documents.' },
          { label: 'Sign-off', detail: 'Review unit cost per resolved task, budget alerts and the fallback if the model is down.' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'Build vs buy: monthly cost',
        caption: 'A simple hosted API versus self-hosted GPU comparison.',
        sliders: [
          { id: 'requests', label: 'Requests per month', min: 10000, max: 1000000, step: 10000, value: 200000, unit: '' },
          { id: 'tokens', label: 'Blended tokens per request', min: 500, max: 8000, step: 250, value: 2000, unit: '' },
          { id: 'price', label: 'Hosted price per 1M tokens', min: 0.5, max: 10, step: 0.25, value: 2.5, unit: ' $' },
          { id: 'gpuCost', label: 'One GPU per month', min: 500, max: 6000, step: 250, value: 2500, unit: ' $' },
          { id: 'gpus', label: 'GPUs needed', min: 1, max: 8, step: 1, value: 2, unit: '' },
        ],
        compute: (v: Record<string, number>) => {
          const hosted = (v.requests * v.tokens * v.price) / 1_000_000;
          const selfHosted = v.gpuCost * v.gpus;
          const hostedWins = hosted <= selfHosted;
          const diff = Math.abs(hosted - selfHosted);
          return [
            { label: 'Hosted API / month', value: '$' + Math.round(hosted).toLocaleString('en-US'), tone: hostedWins ? 'good' : 'neutral', hint: 'requests × tokens ÷ 1M × price' },
            { label: 'Self-hosted / month', value: '$' + Math.round(selfHosted).toLocaleString('en-US'), tone: hostedWins ? 'neutral' : 'good', hint: 'GPU cost × GPUs (before engineering and ops time)' },
            { label: 'Cheaper on paper', value: hostedWins ? 'Hosted API' : 'Self-hosted', tone: hostedWins ? 'good' : 'warn', hint: `Difference: $${Math.round(diff).toLocaleString('en-US')} per month` },
          ];
        },
      },
      playground: {
        title: 'Cost per resolved request',
        brief:
          'Write unitEconomics(requests, costPerRequest, resolutionRate). Return costPerRequest ÷ resolutionRate, rounded to 4 decimals. If resolutionRate is 0 or less, return -1.',
        entry: 'unitEconomics',
        starter: `function unitEconomics(requests, costPerRequest, resolutionRate) {
  // Failed or escalated requests still cost money. Divide by the resolution rate.
  return 0;
}`,
        solution: `function unitEconomics(requests, costPerRequest, resolutionRate) {
  if (resolutionRate <= 0) return -1;
  return Number((costPerRequest / resolutionRate).toFixed(4));
}`,
        tests: [
          { args: [1000, 0.012, 0.8], expected: 0.015, label: 'A 0.012 cost becomes 0.015 per resolved request' },
          { args: [5000, 0.03, 0.6], expected: 0.05, label: 'A low resolution rate raises the real unit cost' },
          { args: [250, 0.0075, 1], expected: 0.0075, label: 'Perfect resolution leaves the cost unchanged' },
          { args: [100, 0.01, 0], expected: -1, label: 'Zero resolution returns the sentinel value' },
        ],
        hint: 'Check resolutionRate first, then return Number((costPerRequest / resolutionRate).toFixed(4)).',
      },
      quiz: [
        {
          question: 'Why is cost per resolved request more useful than cost per API call?',
          options: [
            'It is always a smaller number',
            'It includes failed and escalated attempts, so it reflects the real cost of delivering an outcome',
            'It removes the need to count tokens',
            'It only applies to self-hosted models',
          ],
          answer: 1,
          explanation:
            'A cheap call that fails twice still costs money and staff time. Outcomes expose the true unit cost.',
        },
        {
          question: 'A client wants an air-gapped deployment for a low-risk FAQ bot. What is the right first response?',
          options: [
            'Agree immediately and buy GPUs',
            'Clarify the policy requirement and compare placement options with the security owner',
            'Ignore the requirement because it is expensive',
            'Send the data to a public API and ask for forgiveness later',
          ],
          answer: 1,
          explanation:
            'Placement follows policy and risk. Confirm the real constraint, then present options and costs. Never bypass a security requirement.',
        },
      ],
    },
    {
      id: 'security-handover',
      title: 'Security, Compliance & Handover',
      summary:
        'Earn trust: know which data rules apply, log what happened, gate risky actions, survive hostile questions and leave the client able to run the system without you.',
      minutes: 22,
      bullets: [
        'Map the obligations: India’s DPDP Act, GDPR where relevant, data residency, retention limits and the client’s own policies.',
        'Keep audit logs, a model card and a data-flow diagram. SOC 2 and ISO 27001 requests are easier when evidence is a by-product of operations.',
        'Guard against prompt injection across tenants and tools. Use human approval for high-impact actions and rehearse incident response inside the client environment.',
        'In the review, defend trade-offs and show failure modes on purpose. Then hand over runbooks, training and adoption metrics so the client team owns it.',
      ],
      terms: [
        { term: 'DPDP Act', def: 'India’s Digital Personal Data Protection Act, which sets rules for processing personal data.' },
        { term: 'Data residency', def: 'A requirement that data is stored or processed in a specific region.' },
        { term: 'Human-in-the-loop', def: 'A person reviews or approves an action before it takes effect.' },
        { term: 'Runbook', def: 'Step-by-step guidance for operating and recovering a service.' },
      ],
      lens: {
        early: 'Learn to write a clear runbook and to say “I do not know yet, here is how I will find out”. Both build trust fast.',
        senior: 'Own the hostile review. A calm walkthrough of failure modes, controls and rollback beats a flawless-sounding pitch.',
      },
      animation: {
        kind: 'flow',
        title: 'Handover that sticks',
        caption: 'The engagement ends when the client can operate the system without you.',
        steps: [
          { label: 'Threat review', detail: 'Test injection through documents and tools, cross-tenant access and PII leaks in traces.' },
          { label: 'Compliance pack', detail: 'Data-flow map, retention policy, audit log, model card and subprocessor list.' },
          { label: 'Approval gates', detail: 'High-impact actions pause for a named role. Every approval is logged.' },
          { label: 'Runbook', detail: 'Dashboards, alerts, rollback steps, known failure modes and who to call.' },
          { label: 'Enablement', detail: 'Train the client team. Shadow two on-call rotations together.' },
          { label: 'Rollout', detail: 'Track adoption and impact against the baseline. Report openly, including misses.' },
        ],
      },
      example: {
        kind: 'choice',
        title: 'Hostile architecture review',
        caption: 'The client CTO asks: "Why should we trust a probabilistic model with our pricing approvals?" Pick a response.',
        mode: 'options',
        scenarios: [
          {
            label: 'Accept the risk, then show the controls',
            resultTitle: 'Trust through specifics',
            tone: 'good',
            lines: [
              '“The model can be wrong. That is why it never approves a price on its own.”',
              'Show the human approval gate, 200-case eval with the failure examples, audit log and rollback plan.',
              'Name what is still unknown and the test that will answer it this week.',
            ],
          },
          {
            label: 'Say the model is 99.9% accurate',
            resultTitle: 'Overclaim',
            tone: 'bad',
            lines: [
              'A number without a test set or failure analysis invites the next question you cannot answer.',
              'One shown counterexample destroys credibility for the rest of the review.',
            ],
          },
          {
            label: 'Promise to fine-tune until it never makes mistakes',
            resultTitle: 'Impossible promise',
            tone: 'warn',
            lines: [
              'No probabilistic system can promise zero errors on open-ended inputs.',
              'The right answer is a control system: narrow scope, approvals, evals and a safe fallback.',
            ],
          },
        ],
      },
      playground: {
        title: 'Escalate data incidents',
        brief:
          'Write classifyIncident(incident). Rules in order: if piiLeaked && external → "critical"; else if piiLeaked → "high"; else if customerImpact → "medium"; otherwise → "low".',
        entry: 'classifyIncident',
        starter: `function classifyIncident(incident) {
  // Apply the rules in the exact order from the brief.
  return 'low';
}`,
        solution: `function classifyIncident(incident) {
  if (incident.piiLeaked && incident.external) return 'critical';
  if (incident.piiLeaked) return 'high';
  if (incident.customerImpact) return 'medium';
  return 'low';
}`,
        tests: [
          { args: [{ piiLeaked: true, external: true, customerImpact: true }], expected: 'critical', label: 'PII outside the boundary is critical' },
          { args: [{ piiLeaked: true, external: false, customerImpact: true }], expected: 'high', label: 'Contained PII leak is high' },
          { args: [{ piiLeaked: false, external: true, customerImpact: true }], expected: 'medium', label: 'Customer impact without PII is medium' },
          { args: [{ piiLeaked: false, external: false, customerImpact: false }], expected: 'low', label: 'Internal, no PII and no impact is low' },
        ],
        hint: 'Order matters. Check piiLeaked with external first, then piiLeaked alone.',
      },
      quiz: [
        {
          question: 'In an architecture review, you do not know the answer to a latency question. What is the best response?',
          options: [
            'Invent a plausible number',
            'Say you do not know yet, describe how you will measure it, and give a date for the answer',
            'Change the subject',
            'Blame the cloud provider',
          ],
          answer: 1,
          explanation:
            'A specific plan beats a guess. Reviewers are testing whether you can be trusted with production decisions.',
        },
        {
          question: 'What makes a handover credible?',
          options: [
            'A long slide deck with the team’s photos',
            'A tested runbook, trained owners, recorded failure drills and adoption metrics against the baseline',
            'Keeping the system dependent on your team for changes',
            'Removing the audit logs to simplify operations',
          ],
          answer: 1,
          explanation:
            'Handover is proven when the client team can operate, recover and improve the system without calling you first.',
        },
      ],
    },
  ],
};
