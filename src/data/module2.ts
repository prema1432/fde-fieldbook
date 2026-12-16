import type { CourseModule } from './types';

export const module2: CourseModule = {
  id: 'backend-api',
  number: 2,
  title: 'Backend & API Engineering',
  short: 'Backend & APIs',
  weeks: '2 weeks',
  description:
    'Write Python you can debug, call APIs without breaking under load, and stream answers while keeping an eye on cost.',
  projectName: 'Personal AI Morning Briefing',
  lens: {
    early: 'This is the craft layer. Clean functions, timeouts and retries will save you in every later project.',
    senior: 'Focus on failure modes: timeouts, backoff budgets, streaming UX and cost per request under real traffic.',
  },
  story: {
    title: 'ఉదయం 7 గంటల బ్రీఫింగ్',
    titleEn: 'The 7 a.m. briefing',
    minutes: 2,
    paragraphs: [
      'అరుణ తన క్లయింట్‌కు "Personal AI Morning Briefing" కట్టాలనుకుంది. మొదటి వెర్షన్ ఒకే ఫైల్‌లో ఉంది. ఒక API కాల్ ఫెయిల్ అయితే మొత్తం బ్రీఫింగ్ ఆగిపోయేది.',
      'ఆమె కోడ్‌ను చిన్న ఫంక్షన్లుగా విభజించింది: వాతావరణం, క్యాలెండర్, వార్తల సమ్మరీ. ప్రతి కాల్‌కు టైమౌట్ పెట్టింది. సర్వర్ 429 లేదా 503 ఇస్తే కొంచెం వేచి మళ్లీ ప్రయత్నించేలా రాసింది.',
      'వాతావరణం, క్యాలెండర్ కాల్స్‌ను async‌గా ఒకేసారి నడిపింది. కీలను .env‌లో పెట్టి Git నుంచి దూరంగా ఉంచింది. సమాధానాన్ని స్ట్రీమ్ చేయడం వల్ల యూజర్‌కు మొదటి వాక్యం త్వరగా కనిపించింది. ప్రతి రిక్వెస్ట్ ఖర్చును కూడా లాగ్ చేసింది.',
    ],
    example:
      'ఉదయం 7కి వాతావరణం, క్యాలెండర్, టాప్ 3 వార్తలు ఒకే మెసేజ్‌లో; ఒక మూలం ఆగినా మిగతావి వస్తాయి.',
    gloss:
      'Aruna splits the briefing into small functions with timeouts and retries. Async calls run together, secrets stay in .env, streaming shows the first line fast, and every request logs its cost.',
  },
  project: {
    name: 'Personal AI Morning Briefing',
    brief:
      'Build a small service that combines weather, calendar and top news into one short briefing. One failing source must not sink the whole response.',
    deliverables: [
      'Three source functions with timeouts and a JSON cache',
      'One async endpoint that streams a briefing over SSE',
      'A cost line in the logs: tokens in, tokens out, estimated dollars',
    ],
    doneWhen: [
      'With one source forced to fail, the other two still produce a briefing',
      'A 429 response is retried with backoff and succeeds within the budget',
    ],
    angle: {
      early: 'Keep it to one Python file plus a .env. Make each source function small and testable.',
      senior: 'Add per-source latency budgets, cached prompt prefixes and a cost dashboard before you call the pilot production-ready.',
    },
  },
  topics: [
    {
      id: 'python-that-ships',
      title: 'Python That Ships',
      summary:
        'You do not need every Python feature. You need clean functions, safe files, clear errors and a project layout another engineer can read.',
      minutes: 18,
      bullets: [
        'Lists, dicts and sets cover most data work. Pick the structure that makes the common operation cheap.',
        'Read and write JSON with json.load and json.dumps. Validate required keys before you trust the data.',
        'Raise errors with context. Catch only what you can handle; do not hide every failure.',
        'Keep secrets in environment variables. Use src/, prompts/, tests/ and notebooks/ so the repo has one obvious place for each thing.',
      ],
      terms: [
        { term: 'venv', def: 'A project-local Python environment that keeps dependencies separate.' },
        { term: 'dotenv', def: 'A file of local environment variables, never committed to Git.' },
        { term: 'Exception', def: 'Python’s signal that an operation failed and needs a decision.' },
        { term: 'src layout', def: 'A folder structure that separates importable code from scripts and tests.' },
      ],
      lens: {
        early: 'Learn the 20% of Python you will use daily: functions, dicts, JSON, exceptions and imports.',
        senior: 'Set the repo standard early. A simple src layout and typed boundaries prevent most handover pain.',
      },
      animation: {
        kind: 'flow',
        title: 'From script to small service',
        caption: 'One job per function. One clear place for secrets and outputs.',
        steps: [
          { label: 'main.py', detail: 'Parses the schedule and chooses which jobs to run. No prompt text lives here.' },
          { label: 'Fetch', detail: 'Each source gets a function with its own timeout, parser and error type.' },
          { label: 'Validate', detail: 'Required fields are checked before data moves further into the app.' },
          { label: 'LLM call', detail: 'The prompt template comes from prompts/. The key comes from the environment.' },
          { label: 'Save JSON', detail: 'The briefing is written with json.dumps and a timestamp so reruns are traceable.' },
        ],
      },
      example: {
        kind: 'json',
        title: 'JSON doctor',
        caption: 'Edit a request payload. Required fields and types are checked live.',
        sample: `{
  "prompt": "Summarise today's top 3 updates.",
  "model": "fast-model",
  "temperature": 0.2
}`,
      },
      playground: {
        title: 'Parse a saved briefing',
        brief:
          'Write loadBriefing(raw). Parse the JSON string and return its items array. If parsing fails or items is not an array, throw new Error("Invalid briefing").',
        entry: 'loadBriefing',
        starter: `function loadBriefing(raw) {
  // Parse raw, check that .items is an array, then return it.
  // On any problem throw new Error('Invalid briefing').
  return [];
}`,
        solution: `function loadBriefing(raw) {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data.items)) {
      throw new Error('items missing');
    }
    return data.items;
  } catch (error) {
    throw new Error('Invalid briefing');
  }
}`,
        tests: [
          {
            args: ['{"items":["Weather: 29C","Standup at 10:00"]}'],
            expected: ['Weather: 29C', 'Standup at 10:00'],
            label: 'A valid briefing returns its items',
          },
          {
            args: ['{"items":"none"}'],
            throws: 'Invalid briefing',
            label: 'A non-array items field throws a clear error',
          },
          {
            args: ['{broken json'],
            throws: 'Invalid briefing',
            label: 'Malformed JSON becomes one predictable error',
          },
        ],
        hint: 'Wrap JSON.parse in try/catch. Throw a new Error with the exact message so tests can compare it.',
      },
      quiz: [
        {
          question: 'Where should an API key live for a local Python project?',
          options: [
            'In an environment variable loaded from a git-ignored .env file',
            'Hard-coded in main.py',
            'In the README',
            'Inside the prompt template',
          ],
          answer: 0,
          explanation:
            'Secrets belong in environment variables. Keep local values in a git-ignored .env and use the host’s secret store in production.',
        },
        {
          question: 'A briefing file has valid JSON but no items field. What should the loader do?',
          options: [
            'Return an empty list silently',
            'Raise a clear validation error',
            'Send the raw object to the LLM',
            'Delete the file',
          ],
          answer: 1,
          explanation:
            'Valid JSON is not valid data. Validate the shape and fail with a clear error the caller can handle.',
        },
      ],
    },
    {
      id: 'async-resilient-apis',
      title: 'Async & Resilient APIs',
      summary:
        'Networks fail. Call APIs with timeouts, retries, backoff, pagination and async concurrency without hammering the provider.',
      minutes: 18,
      bullets: [
        'Retry 429 and 5xx with exponential backoff and jitter. Do not retry most 4xx errors; fix the request.',
        'Every network call needs a timeout. A missing timeout is an outage waiting for a slow dependency.',
        'Read pagination metadata and keep fetching until the next cursor is empty. Save the cursor for incremental sync.',
        'Use asyncio.gather for independent calls, and a semaphore when you need to cap concurrency.',
      ],
      terms: [
        { term: 'Idempotent', def: 'A request that can be repeated without changing the result twice.' },
        { term: 'Backoff', def: 'Waiting longer after each failed attempt before retrying.' },
        { term: 'Jitter', def: 'A small random delay that stops many clients retrying together.' },
        { term: 'Semaphore', def: 'A counter that limits how many async tasks run at once.' },
      ],
      lens: {
        early: 'Memorise the habit: timeout, retry only when safe, and cap the attempts.',
        senior: 'Own the failure budget: retry amplification, queue backpressure and idempotency keys are architecture decisions.',
      },
      animation: {
        kind: 'flow',
        title: 'Retry with backoff',
        caption: 'Fast failure, a short wait, then a bounded retry.',
        steps: [
          { label: 'Send', detail: 'The client calls the weather API with a 4-second timeout and an idempotency key.' },
          { label: '429', detail: 'The provider says slow down. The response includes Retry-After: 1 second.' },
          { label: 'Wait', detail: 'The client waits, adds jitter, then retries. Attempt 2 of 4.' },
          { label: 'Retry', detail: 'Another 429 arrives. The next wait doubles to 2 seconds.' },
          { label: '200 OK', detail: 'Attempt 3 succeeds. The result is cached so the next briefing is faster.' },
        ],
      },
      example: {
        kind: 'retry',
        title: 'Retry simulator',
        caption: 'Set a failure chance and send a request. See how many attempts it takes.',
      },
      playground: {
        title: 'Retry only when it helps',
        brief:
          'Write withRetry(outcomes, maxAttempts). outcomes is the list of results you would get on each attempt. Use up to maxAttempts entries. Keep going only while the current result is "retry". Return the final result. If outcomes is empty, return "retry".',
        entry: 'withRetry',
        starter: `function withRetry(outcomes, maxAttempts) {
  // Walk through up to maxAttempts results.
  // Stop on the first result that is not 'retry'.
  return 'retry';
}`,
        solution: `function withRetry(outcomes, maxAttempts) {
  if (outcomes.length === 0) return 'retry';
  let result = 'retry';
  const limit = Math.min(maxAttempts, outcomes.length);
  for (let i = 0; i < limit; i++) {
    result = outcomes[i];
    if (result !== 'retry') return result;
  }
  return result;
}`,
        tests: [
          { args: [['retry', 'ok'], 3], expected: 'ok', label: 'Stops as soon as the request succeeds' },
          { args: [['fail', 'ok'], 3], expected: 'fail', label: 'Does not retry a non-retryable failure' },
          { args: [['retry', 'retry', 'ok'], 3], expected: 'ok', label: 'Uses all allowed attempts when needed' },
          { args: [['retry', 'retry', 'ok'], 2], expected: 'retry', label: 'Respects the attempt budget' },
          { args: [['retry', 'retry'], 5], expected: 'retry', label: 'Returns the last result when every try says retry' },
        ],
        hint: 'First check the empty list. Then loop only up to Math.min(maxAttempts, outcomes.length).',
      },
      quiz: [
        {
          question: 'Which response is usually safe to retry automatically?',
          options: ['400 Bad Request', '401 Unauthorized', '429 Too Many Requests', '404 Not Found'],
          answer: 2,
          explanation:
            '429 and most 5xx responses are temporary. Most 4xx responses mean the request itself is wrong and will keep failing.',
        },
        {
          question: 'Why add jitter to exponential backoff?',
          options: [
            'To make the total latency lower every time',
            'To stop thousands of clients from retrying at the same instant',
            'To avoid needing a timeout',
            'To increase the token limit',
          ],
          answer: 1,
          explanation:
            'Jitter spreads retries over time. Without it, a shared outage can trigger a synchronised retry storm.',
        },
      ],
    },
    {
      id: 'sdks-streaming-cost',
      title: 'SDKs, Streaming & Cost',
      summary:
        'Use provider SDKs well. Stream tokens to the user, cache stable prompt prefixes and measure cost per request instead of guessing.',
      minutes: 20,
      bullets: [
        'A provider SDK handles auth, retries and streaming events. Pin its version and wrap it behind one internal function.',
        'Streaming improves perceived speed: time to first token matters more than total time for chat and summaries.',
        'Prompt caching discounts a stable prefix such as system rules and long reference text. Keep the prefix identical to get the hit.',
        'Track input tokens, output tokens and cached tokens for every feature. Log a dollar estimate, not just a token count.',
      ],
      terms: [
        { term: 'TTFT', def: 'Time to first token: the wait before the user sees any output.' },
        { term: 'SSE', def: 'Server-Sent Events: a one-way stream from server to browser.' },
        { term: 'Prompt caching', def: 'Reusing computed state for an unchanged prompt prefix at a lower price.' },
        { term: 'DSPy', def: 'A framework for compiling and optimising prompt programs against examples.' },
      ],
      lens: {
        early: 'Start with streaming and one cost log line. They are small changes with a big product impact.',
        senior: 'Cache the stable prefix, measure cost per resolved task, and put a budget guard in front of expensive flows.',
      },
      animation: {
        kind: 'flow',
        title: 'Streaming a response',
        caption: 'The request is not done until cost and usage are logged.',
        steps: [
          { label: 'Request', detail: 'The client sends messages with a stable system prefix and stream: true.' },
          { label: 'First token', detail: 'The first text arrives after the time-to-first-token delay. The UI can render now.' },
          { label: 'Stream', detail: 'Tokens arrive in order. The user reads while the model is still generating.' },
          { label: 'Stop', detail: 'A finish reason arrives. The server closes the stream cleanly.' },
          { label: 'Usage log', detail: 'Input, cached and output tokens are recorded with the latency and dollar cost.' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'Latency & cost lab',
        caption: 'Move the sliders to see how output length, speed and caching change cost.',
        sliders: [
          { id: 'input', label: 'Input tokens', min: 500, max: 8000, step: 500, value: 1500, unit: ' tok' },
          { id: 'output', label: 'Output tokens', min: 100, max: 2000, step: 100, value: 600, unit: ' tok' },
          { id: 'speed', label: 'Stream speed', min: 20, max: 120, step: 10, value: 60, unit: ' tok/s' },
          { id: 'inRate', label: 'Input price', min: 0.15, max: 5, step: 0.05, value: 1, unit: ' $/1M' },
          { id: 'outRate', label: 'Output price', min: 0.6, max: 15, step: 0.2, value: 4, unit: ' $/1M' },
          { id: 'cache', label: 'Prefix cache hit', min: 0, max: 100, step: 5, value: 60, unit: '%' },
        ],
        compute: (v: Record<string, number>) => {
          const cached = v.input * (v.cache / 100);
          const fresh = v.input - cached;
          const cost = (fresh * v.inRate + cached * v.inRate * 0.1 + v.output * v.outRate) / 1_000_000;
          const totalLatency = 0.4 + v.output / v.speed;
          return [
            { label: 'Cost per 1,000 calls', value: '$' + (cost * 1000).toFixed(2), tone: 'neutral', hint: 'Fresh input, cached input at 10%, plus output' },
            { label: 'Total response time', value: totalLatency.toFixed(1) + ' s', tone: 'neutral', hint: '0.4s fixed overhead + output tokens ÷ stream speed' },
            { label: 'Cache saving', value: '$' + ((cached * v.inRate * 0.9 * 1000) / 1_000_000).toFixed(2), tone: 'good', hint: 'Saved per 1,000 calls versus no cache' },
          ];
        },
      },
      playground: {
        title: 'Price a streaming request',
        brief:
          'Write streamingCost({ inputTokens, outputTokens, inputRate, outputRate, cachedInputTokens = 0 }). Rates are dollars per million tokens. Cached input is billed at 10% of inputRate. Return the total in dollars, rounded to 4 decimals.',
        entry: 'streamingCost',
        starter: `function streamingCost({ inputTokens, outputTokens, inputRate, outputRate, cachedInputTokens = 0 }) {
  // Fresh input + cached input at 10% + output. Divide by 1,000,000.
  return 0;
}`,
        solution: `function streamingCost({ inputTokens, outputTokens, inputRate, outputRate, cachedInputTokens = 0 }) {
  const freshInput = inputTokens - cachedInputTokens;
  const total =
    (freshInput * inputRate + cachedInputTokens * inputRate * 0.1 + outputTokens * outputRate) / 1_000_000;
  return Number(total.toFixed(4));
}`,
        tests: [
          {
            args: [{ inputTokens: 1000, outputTokens: 500, inputRate: 2, outputRate: 8 }],
            expected: 0.006,
            label: 'Fresh input plus output',
          },
          {
            args: [{ inputTokens: 1000, outputTokens: 500, inputRate: 2, outputRate: 8, cachedInputTokens: 500 }],
            expected: 0.0051,
            label: 'Cached input is billed at one tenth',
          },
          {
            args: [{ inputTokens: 0, outputTokens: 0, inputRate: 3, outputRate: 9 }],
            expected: 0,
            label: 'Zero usage costs zero',
          },
        ],
        hint: 'freshInput = inputTokens - cachedInputTokens. Add the three parts before dividing by one million.',
      },
      quiz: [
        {
          question: 'A chat app streams tokens. Which metric best captures how fast the user sees something useful?',
          options: ['Total output tokens', 'Time to first token', 'Number of retries', 'Prompt cache size'],
          answer: 1,
          explanation:
            'Time to first token is what the user waits for before reading starts. Total latency still matters, but streaming makes TTFT the first perceived delay.',
        },
        {
          question: 'What makes prompt caching more likely to hit?',
          options: [
            'Changing the system prompt on every request',
            'Putting stable content at the start and keeping that prefix identical',
            'Raising the temperature',
            'Streaming the response',
          ],
          answer: 1,
          explanation:
            'Caches match the prefix. Stable instructions and reference text at the start give the provider a reusable prefix.',
        },
      ],
    },
  ],
};
