import type { CourseModule } from './types';

export const module6: CourseModule = {
  id: 'cloud-devops',
  number: 6,
  title: 'Cloud & DevOps',
  short: 'Cloud & DevOps',
  weeks: '2 weeks',
  description:
    'Put your AI on the internet safely: a streaming API in a container, a CI/CD gate that includes evals, and traces that show quality and cost.',
  projectName: 'Put Your AI on the Internet',
  lens: {
    early: 'Ship one small service end to end. A live URL with logs teaches more than three local notebooks.',
    senior: 'Focus on operability: rollback, p95 latency, spend alerts, prompt regression gates and an on-call runbook.',
  },
  story: {
    title: 'శుక్రవారం సాయంత్రం డిప్లాయ్',
    titleEn: 'The Friday-evening deploy',
    minutes: 2,
    paragraphs: [
      'శుక్రవారం సాయంత్రం 6కి క్లయింట్‌కు లింక్ ఇవ్వాలి. అరుణ కోడ్‌ను Docker ఇమేజ్‌లో పెట్టి, GitHub Actionsలో టెస్టులు, ప్రాంప్ట్ రిగ్రెషన్ ఎవాల్స్ నడిపింది. ఎవాల్ స్కోర్ 4% పడింది; పైప్‌లైన్ డిప్లాయ్‌ను ఆపేసింది.',
      'LangSmith ట్రేస్‌లో ఒక ప్రాంప్ట్ మార్పు కారణం అని కనిపించింది. ఆమె దాన్ని సరిచేసి మళ్లీ పుష్ చేసింది. ఇమేజ్ ECRకు వెళ్లింది, ECS Fargateలో కొత్త టాస్క్ మొదలైంది, హెల్త్ చెక్ పాస్ అయ్యింది.',
      'కాష్, రేట్ లిమిట్, ట్రేసింగ్ మొదటి నుంచే ఉన్నాయి. ఒక వారం తర్వాత లేటెన్సీ పెరిగినప్పుడు, ట్రేస్ చూసి రీర్యాంకర్ నెమ్మదిగా ఉందని గుర్తించారు. ఇది అంతా డిప్లాయ్ రోజే కాకుండా ముందే సిద్ధం చేసిన వ్యవస్థ.',
    ],
    example:
      'AI మార్నింగ్ బ్రీఫింగ్ API: FastAPI + Docker + GitHub Actions + ECS Fargate, ఎవాల్ గేట్ మరియు ఆటోమేటిక్ రోల్‌బ్యాక్.',
    gloss:
      'A Friday deploy is blocked when prompt evals drop 4%. A trace finds the prompt change. After the fix, the image goes to ECR and ECS Fargate, and the health check passes. Caching, rate limits and tracing are already in place, so a later latency jump is traced to the reranker within minutes.',
  },
  project: {
    name: 'Put Your AI on the Internet',
    brief:
      'Deploy your RAG or agent service behind a public HTTPS endpoint with auth, rate limiting, streaming, CI/CD and tracing.',
    deliverables: [
      'A Dockerfile and docker-compose file for API + vector store + Redis',
      'A GitHub Actions workflow: tests, eval gate, build, push, deploy',
      'A live trace dashboard link with latency, errors and cost per request',
    ],
    doneWhen: [
      'A failing eval blocks deployment before the image reaches the registry',
      'You can point to one real request and show its full trace and cost',
    ],
    angle: {
      early: 'Use one cloud service and the smallest instance. Learn the pipeline; cost tuning comes later.',
      senior: 'Define SLOs, rollback triggers, rate limits and spend alerts. The deploy is not done until on-call can diagnose it.',
    },
  },
  topics: [
    {
      id: 'fastapi-docker',
      title: 'Ship with FastAPI & Docker',
      summary:
        'Wrap the model in an API that streams, authenticates, rate-limits and runs the same way on your laptop and in the cloud.',
      minutes: 20,
      bullets: [
        'FastAPI async routes fit I/O-bound LLM calls. Use Server-Sent Events for streaming and validate inputs with Pydantic.',
        'Add auth middleware before the route body runs. Use a rate limiter such as slowapi to protect both the service and the model budget.',
        'Build small images from a slim base, run as a non-root user and keep secrets out of image layers.',
        'docker-compose runs the API, vector store and Redis together locally. Add health checks so dependencies start in the right order.',
      ],
      terms: [
        { term: 'SSE', def: 'Server-Sent Events: a stream of text events over one HTTP response.' },
        { term: 'Middleware', def: 'Code that runs around each request, such as auth or logging.' },
        { term: 'Token bucket', def: 'A rate-limit model: tokens refill over time and each request spends some.' },
        { term: 'Health check', def: 'An endpoint or command that reports whether a service is ready.' },
      ],
      lens: {
        early: 'Get one route, one auth check and one container working. Do not start with Kubernetes.',
        senior: 'Decide limits from the budget: requests per minute, max input tokens, concurrency and queue behaviour under overload.',
      },
      animation: {
        kind: 'flow',
        title: 'Inside the container',
        caption: 'Every request crosses the same guards before it reaches the model.',
        steps: [
          { label: 'Request', detail: 'A client sends a question with a bearer token to the /ask endpoint.' },
          { label: 'Auth', detail: 'Middleware verifies the token and tenant before reading the body.' },
          { label: 'Rate limit', detail: 'Redis tracks the bucket. Over-limit calls get 429 with Retry-After.' },
          { label: 'Route', detail: 'FastAPI validates input, runs retrieval and builds the prompt.' },
          { label: 'Stream', detail: 'The LLM response streams back as SSE events with a final usage event.' },
        ],
      },
      example: {
        kind: 'bucket',
        title: 'Token bucket rate limiter',
        caption: 'The bucket holds 5 requests and refills 2 tokens per second. Try a burst.',
        capacity: 5,
        refillPerSecond: 2,
      },
      playground: {
        title: 'Implement a token bucket check',
        brief:
          'Write allowRequest({ tokens, capacity, refill, elapsed, cost = 1 }). First add refill × elapsed to tokens, capped at capacity. Then allow the request if tokens >= cost. Return { allowed, tokens } where tokens is the balance after the request (or after refill if blocked), rounded to 2 decimals.',
        entry: 'allowRequest',
        starter: `function allowRequest({ tokens, capacity, refill, elapsed, cost = 1 }) {
  // 1. Refill the bucket, capped at capacity.
  // 2. If balance >= cost, subtract cost and allow.
  // 3. Return { allowed, tokens }.
  return { allowed: false, tokens };
}`,
        solution: `function allowRequest({ tokens, capacity, refill, elapsed, cost = 1 }) {
  let balance = Math.min(capacity, tokens + refill * elapsed);
  let allowed = false;
  if (balance >= cost) {
    allowed = true;
    balance -= cost;
  }
  return { allowed, tokens: Number(balance.toFixed(2)) };
}`,
        tests: [
          {
            args: [{ tokens: 2, capacity: 5, refill: 1, elapsed: 1, cost: 1 }],
            expected: { allowed: true, tokens: 2 },
            label: 'Refill arrives, then the request spends one token',
          },
          {
            args: [{ tokens: 1, capacity: 5, refill: 2, elapsed: 0.5, cost: 3 }],
            expected: { allowed: false, tokens: 2 },
            label: 'A costly request is blocked when the balance is short',
          },
          {
            args: [{ tokens: 5, capacity: 5, refill: 1, elapsed: 10, cost: 1 }],
            expected: { allowed: true, tokens: 4 },
            label: 'Refill never exceeds capacity',
          },
          {
            args: [{ tokens: 0.5, capacity: 2, refill: 1, elapsed: 1 }],
            expected: { allowed: true, tokens: 0.5 },
            label: 'The default cost is one token',
          },
        ],
        hint: 'Use Math.min(capacity, tokens + refill * elapsed) first. Only subtract cost when allowed.',
      },
      quiz: [
        {
          question: 'Why run the rate-limit check before the LLM call?',
          options: [
            'To make the prompt shorter',
            'To reject excess traffic before it spends model tokens and money',
            'To avoid validating the request body',
            'To increase the model’s context window',
          ],
          answer: 1,
          explanation:
            'Rate limiting protects both availability and budget. Check it before expensive work runs.',
        },
        {
          question: 'A Docker image contains an API key in an ENV layer. What is the risk?',
          options: [
            'The image will not start',
            'Anyone who can pull the image can read the key',
            'The key stops working automatically',
            'There is no risk because images are private',
          ],
          answer: 1,
          explanation:
            'Image layers can be inspected. Inject secrets at runtime from a secret manager or environment configuration.',
        },
      ],
    },
    {
      id: 'cicd-cloud',
      title: 'CI/CD & Cloud Run',
      summary:
        'A pipeline should prove three things before deploy: the code works, the prompt still works, and the container can run. Then ship it without SSH-ing into a server.',
      minutes: 20,
      bullets: [
        'A GitHub Actions workflow runs tests, builds the image, pushes to a registry and deploys. Keep credentials in OIDC-backed short-lived roles where possible.',
        'Run prompt and retrieval evals in CI on a fixed golden set. A quality drop should fail the pipeline, not surprise a user.',
        'On AWS, ECR stores images, ECS Fargate runs containers behind an ALB, and CloudWatch collects logs. S3 and RDS cover objects and relational state.',
        'Use health checks and rolling deployments. Autoscaling and Spot instances reduce cost for suitable workloads, but protect stateful and latency-critical parts.',
      ],
      terms: [
        { term: 'CI/CD', def: 'Automated checks, build and deployment after each change.' },
        { term: 'ECR', def: 'Amazon’s container image registry.' },
        { term: 'ECS Fargate', def: 'AWS serverless container compute: run tasks without managing servers.' },
        { term: 'Rollback', def: 'Returning to the last known-good version after a failed release.' },
      ],
      lens: {
        early: 'Start with one workflow: test, build, deploy. Add eval gates once the happy path is boring.',
        senior: 'Design release safety: canary traffic, automatic rollback on health or eval regression, and a clear owner for failed deploys.',
      },
      animation: {
        kind: 'flow',
        title: 'Commit to production',
        caption: 'Nothing reaches users until tests, evals and health checks pass.',
        steps: [
          { label: 'Commit', detail: 'A developer pushes a branch. The workflow starts from the locked dependency set.' },
          { label: 'Test & eval', detail: 'Unit tests and the golden-set eval run. A quality drop blocks the release.' },
          { label: 'Build', detail: 'A slim container image is built and tagged with the commit SHA.' },
          { label: 'Push image', detail: 'The image is pushed to ECR. Only trusted branches can publish.' },
          { label: 'Deploy', detail: 'ECS Fargate starts a new task definition behind the load balancer.' },
          { label: 'Verify', detail: 'Health checks and smoke tests pass. Traffic shifts. Old task stays for rollback.' },
        ],
      },
      example: {
        kind: 'choice',
        title: 'Pipeline simulator',
        caption: 'Pick what happened on this commit and see whether it ships.',
        scenarios: [
          {
            label: 'All checks pass',
            desc: 'Tests green, eval 92%, health check OK',
            resultTitle: 'Deployed',
            tone: 'good',
            lines: [
              'Unit tests: 48 passed.',
              'Golden eval: 92% (gate: 88%). Prompt regression: none.',
              'Image built and pushed. ECS service updated. Health check passed in 34s.',
            ],
          },
          {
            label: 'Eval drops 12%',
            desc: 'Tests pass, quality gate fails',
            resultTitle: 'Blocked before deploy',
            tone: 'bad',
            lines: [
              'Unit tests: 48 passed.',
              'Golden eval: 76% (gate: 88%). Faithfulness dropped on refund questions.',
              'Pipeline stops. No image is pushed. The failing examples are attached to the run.',
            ],
          },
          {
            label: 'Health check fails',
            desc: 'New task never becomes ready',
            resultTitle: 'Rolled back',
            tone: 'warn',
            lines: [
              'Image deployed. New task fails /health after 3 attempts.',
              'The circuit breaker stops the rollout and restores the previous task definition.',
              'Alert sent with logs. Users stay on the old version.',
            ],
          },
        ],
      },
      playground: {
        title: 'Deployment gate',
        brief:
          'Write canDeploy(run) where run = { testsPassed, evalScore, minEval, imageBuilt, healthPassed }. Return true only when tests passed, evalScore is at least minEval, the image was built and the health check passed.',
        entry: 'canDeploy',
        starter: `function canDeploy(run) {
  // All four gates must pass.
  return false;
}`,
        solution: `function canDeploy(run) {
  return (
    run.testsPassed === true &&
    run.evalScore >= run.minEval &&
    run.imageBuilt === true &&
    run.healthPassed === true
  );
}`,
        tests: [
          { args: [{ testsPassed: true, evalScore: 92, minEval: 88, imageBuilt: true, healthPassed: true }], expected: true, label: 'Everything passes' },
          { args: [{ testsPassed: true, evalScore: 74, minEval: 88, imageBuilt: true, healthPassed: true }], expected: false, label: 'A low eval score blocks the deploy' },
          { args: [{ testsPassed: false, evalScore: 95, minEval: 88, imageBuilt: true, healthPassed: true }], expected: false, label: 'Failing tests block the deploy' },
          { args: [{ testsPassed: true, evalScore: 88, minEval: 88, imageBuilt: false, healthPassed: true }], expected: false, label: 'No image means nothing to deploy' },
          { args: [{ testsPassed: true, evalScore: 90, minEval: 88, imageBuilt: true, healthPassed: false }], expected: false, label: 'A failed health check blocks the deploy' },
        ],
        hint: 'Use && across all four checks. The eval gate allows a score equal to the minimum.',
      },
      quiz: [
        {
          question: 'Why run prompt evals in CI?',
          options: [
            'To replace unit tests',
            'To catch quality regressions before a prompt or retrieval change reaches users',
            'To make the container image smaller',
            'To avoid logging in production',
          ],
          answer: 1,
          explanation:
            'Prompts and retrieval settings change behaviour like code. A fixed eval gate catches harmful changes before release.',
        },
        {
          question: 'What does ECS Fargate provide?',
          options: [
            'A managed relational database',
            'Serverless container compute where AWS runs the tasks without you managing servers',
            'A container image registry',
            'A CDN for static files',
          ],
          answer: 1,
          explanation:
            'Fargate runs containers on managed infrastructure. ECR is the registry, RDS is the database and CloudFront is the CDN.',
        },
      ],
    },
    {
      id: 'observability-llmops',
      title: 'Observability & LLMOps',
      summary:
        'Traditional monitoring tells you the server is up. LLMOps must also tell you whether the answer was good, how much it cost and which prompt version caused the change.',
      minutes: 20,
      bullets: [
        'Trace every request as spans: auth, retrieval, rerank, LLM call, tools and output filtering. LangSmith or an OpenTelemetry setup can capture this.',
        'Watch p95 latency, error rate, time to first token, tokens per request and cost per resolved task. Averages hide the painful tail.',
        'Track answer quality and refusal rate on sampled traffic. Version prompts like code so a trace points to the exact template.',
        'Wire alerts to symptoms users feel: error spikes, budget burn, latency SLO breaches and guardrail failures. Every alert links to a runbook.',
      ],
      terms: [
        { term: 'Trace', def: 'A record of one request and all the spans inside it.' },
        { term: 'p95 latency', def: 'The time within which 95% of requests finish.' },
        { term: 'LLMOps', def: 'Operating LLM systems: tracing, evals, cost control and prompt releases.' },
        { term: 'SLO', def: 'A service-level objective, such as 99% of requests under 3 seconds.' },
      ],
      lens: {
        early: 'Add one trace ID per request and log tokens and cost. That single habit solves many future bugs.',
        senior: 'Tie observability to the client contract: SLOs, budget alerts, quality sampling and a monthly impact report.',
      },
      animation: {
        kind: 'bars',
        title: 'One request, full trace',
        caption: 'Spans add up to the user’s total wait. Find the biggest bar first.',
        steps: [
          { label: 'Capture spans', detail: 'Each step records its start, duration, tokens, cost and status under one trace ID.' },
          { label: 'Find the tail', detail: 'The LLM call is the biggest bar here. In another request, retrieval might be.' },
          { label: 'Alert & learn', detail: 'p95 breaches and budget burn trigger alerts. The trace links cause to change.' },
        ],
        items: [
          { label: 'LLM generation', value: 920, note: '1,240 tok · $0.006' },
          { label: 'Auth + guards', value: 55, note: '0 tok · $0' },
          { label: 'Retrieval', value: 180, note: '0 tok · $0' },
          { label: 'Rerank', value: 95, note: 'local model' },
          { label: 'Output checks', value: 45, note: 'PII + citation check' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'Latency budget lab',
        caption: 'See which span dominates and how much headroom remains under a 3-second target.',
        sliders: [
          { id: 'retrieval', label: 'Retrieval', min: 50, max: 1000, step: 10, value: 180, unit: ' ms' },
          { id: 'rerank', label: 'Rerank', min: 0, max: 800, step: 10, value: 90, unit: ' ms' },
          { id: 'llm', label: 'LLM generation', min: 300, max: 5000, step: 100, value: 1200, unit: ' ms' },
          { id: 'guard', label: 'Guards + output checks', min: 20, max: 500, step: 10, value: 80, unit: ' ms' },
        ],
        compute: (v: Record<string, number>) => {
          const total = v.retrieval + v.rerank + v.llm + v.guard;
          const parts: [string, number][] = [
            ['LLM generation', v.llm],
            ['Retrieval', v.retrieval],
            ['Rerank', v.rerank],
            ['Guards', v.guard],
          ];
          const biggest = parts.sort((a, b) => b[1] - a[1])[0];
          const headroom = ((3000 - total) / 3000) * 100;
          return [
            { label: 'Total before streaming', value: (total / 1000).toFixed(2) + ' s', tone: total <= 3000 ? 'good' : 'bad', hint: 'Sum of all spans in the trace' },
            { label: 'Biggest span', value: biggest[0], tone: 'neutral', hint: `${biggest[1]} ms — optimise this first` },
            { label: 'Headroom under 3s', value: (headroom >= 0 ? '' : '') + headroom.toFixed(0) + '%', tone: headroom >= 20 ? 'good' : headroom >= 0 ? 'warn' : 'bad', hint: 'Negative means over the target' },
          ];
        },
      },
      playground: {
        title: 'Slice a latency budget',
        brief:
          'Write latencyBudget(totalMs, targetMs). Return the percentage headroom as ((targetMs - totalMs) / targetMs) × 100, rounded to 1 decimal. A negative result means the request is over budget.',
        entry: 'latencyBudget',
        starter: `function latencyBudget(totalMs, targetMs) {
  // Return headroom percentage, rounded to 1 decimal.
  return 0;
}`,
        solution: `function latencyBudget(totalMs, targetMs) {
  return Number((((targetMs - totalMs) / targetMs) * 100).toFixed(1));
}`,
        tests: [
          { args: [1200, 2000], expected: 40, label: 'Well inside budget' },
          { args: [2500, 2000], expected: -25, label: 'Over budget gives a negative value' },
          { args: [2000, 2000], expected: 0, label: 'Exactly on budget gives zero' },
          { args: [1234, 3000], expected: 58.9, label: 'Headroom is rounded to one decimal' },
        ],
        hint: 'Subtract, divide by targetMs, multiply by 100, then Number(x.toFixed(1)).',
      },
      quiz: [
        {
          question: 'Users say “the bot is slow”, but average latency is fine. Which metric should you inspect first?',
          options: ['Average cost per day', 'p95 latency broken down by span', 'Total number of users', 'Model parameter count'],
          answer: 1,
          explanation:
            'A good average can hide a slow tail. p95 by span shows whether retrieval, reranking or generation causes the painful requests.',
        },
        {
          question: 'Why version prompts and log the version in each trace?',
          options: [
            'To make prompts longer',
            'So a quality or latency change can be tied to the exact prompt release that caused it',
            'To avoid storing trace IDs',
            'To increase the context window',
          ],
          answer: 1,
          explanation:
            'A prompt is a runtime dependency. Versioning connects a behaviour change to a specific edit, which makes rollback and review possible.',
        },
      ],
    },
  ],
};
