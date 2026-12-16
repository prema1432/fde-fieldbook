import type { CourseModule } from './types';

export const module8: CourseModule = {
  id: 'interview-electives',
  number: 8,
  title: 'Electives: Interview Tracks',
  short: 'Interview Electives',
  weeks: 'Self-paced',
  description:
    'Two self-paced tracks for the fundamentals hiring panels still test: system design and data structures with clear, spoken trade-offs.',
  projectName: 'Interview Readiness Pack',
  lens: {
    early: 'Practise explaining your thinking aloud. A clear pattern and complexity beats a silent perfect answer.',
    senior: 'Refresh the vocabulary and structure. Lead with requirements and trade-offs; do not jump to boxes.',
  },
  story: {
    title: 'ఇంటర్వ్యూ వైపు',
    titleEn: 'Toward the interview',
    minutes: 2,
    paragraphs: [
      'అరుణ ఇంటర్వ్యూకు వెళ్లింది. ఇంటర్వ్యూయర్ "URL షార్టెనర్ డిజైన్ చేయండి" అన్నారు. ఆమె వెంటనే డేటాబేస్ పేర్లు చెప్పకుండా, ముందు అవసరాలు, అంచనా QPS, రీడ్/రైట్ నిష్పత్తి అడిగింది. తర్వాత CDN, క్యాచ్, క్యూలతో ఒక రేఖాచిత్రం గీసింది. "ఇది ఎందుకు?" అన్న ప్రశ్నకు ట్రేడ్‌ఆఫ్ చెప్పింది.',
      'రెండో రౌండ్‌లో "Longest substring without repeating characters" వచ్చింది. ఆమె స్లైడింగ్ విండో గుర్తించి, O(n) పరిష్కారం రాసి, ఖాళీ స్ట్రింగ్, పునరావృత అక్షరాల వంటి ఎడ్జ్ కేసులు పరీక్షించింది.',
      'తెలిసిన జవాబు కూడా ప్రాక్టీస్ లేకపోతే తడబడుతుందని ఆమె గుర్తించింది. అందుకే ప్రతి సాయంత్రం ఒక సిస్టమ్ డిజైన్ ప్రశ్న, రెండు DSA ప్రశ్నలు మాట్లాడుతూ సాధన చేసింది.',
    ],
    example:
      'సిస్టమ్ డిజైన్ + DSA రౌండ్లు: అవసరాలు → అంచనా → ప్యాటర్న్ → కోడ్ → ఎడ్జ్ కేసులు → కాంప్లెక్సిటీ.',
    gloss:
      'In the system design round, Aruna asks about requirements, QPS and read/write ratio before drawing anything. She adds a CDN, cache and queue, and explains each trade-off. In DSA, she recognises a sliding-window problem, writes an O(n) solution and tests edge cases. Daily spoken practice keeps known answers smooth.',
  },
  project: {
    name: 'Interview Readiness Pack',
    brief:
      'Build a personal revision pack: six system design sketches with capacity estimates and ten DSA patterns with one solved example each, explained aloud in under three minutes.',
    deliverables: [
      'Six one-page system sketches: URL shortener, feed, chat, search autocomplete, rate limiter and key-value store',
      'Ten pattern cards with when to use, template, complexity and one trap',
      'A three-minute recorded explanation for two design problems and two coding problems',
    ],
    doneWhen: [
      'You can state requirements and estimate QPS before drawing components',
      'You can name the pattern and complexity before writing code',
    ],
    angle: {
      early: 'Spend most of your time on the core patterns and clear communication. Volume of problems is not the goal.',
      senior: 'Emphasise trade-offs, failure modes and capacity. A crisp constraint check is often the strongest senior signal.',
    },
  },
  topics: [
    {
      id: 'system-design',
      title: 'System Design in Six Moves',
      summary:
        'Interviewers want structure, not memorised diagrams. Estimate load, sketch the path, add caching and queues, then name the trade-offs.',
      minutes: 25,
      bullets: [
        'Clarify functional requirements, scale, read/write ratio and consistency needs before drawing components.',
        'Estimate QPS and storage from daily active users. Peak traffic is often two to ten times the average.',
        'Put a CDN and cache on the hot read path. Add a load balancer in front of stateless API servers.',
        'Use SQL for clear relations and transactions, NoSQL for specific access patterns at scale. Sharding and replication solve different problems.',
        'Queues absorb bursts and decouple slow work. Rate limits, retries with jitter and circuit breakers protect dependencies.',
        'Name consistency trade-offs in user terms: what stale data is acceptable, and for how long?',
      ],
      terms: [
        { term: 'QPS', def: 'Queries or requests per second a system handles.' },
        { term: 'CDN', def: 'A worldwide cache close to users that serves static and cacheable content.' },
        { term: 'Sharding', def: 'Splitting one dataset across machines by a key.' },
        { term: 'CAP theorem', def: 'Under a network partition, a distributed store trades consistency against availability.' },
      ],
      lens: {
        early: 'Practise six classics aloud with a timer. Structure matters more than memorising every product name.',
        senior: 'Spend the first five minutes on constraints and failure modes. Show how you would evolve the design at 10× load.',
      },
      animation: {
        kind: 'flow',
        title: 'Scale a request path',
        caption: 'Each hop solves one bottleneck and adds one new trade-off.',
        steps: [
          { label: 'Client', detail: 'Users open the app or call the public API from browsers and mobile devices.' },
          { label: 'CDN', detail: 'Static assets and cacheable responses are served from an edge location near the user.' },
          { label: 'Load balancer', detail: 'Traffic spreads across stateless API servers. Health checks remove bad instances.' },
          { label: 'Cache', detail: 'Redis serves hot reads. A cache hit avoids the database entirely.' },
          { label: 'Database', detail: 'SQL stores source-of-truth data. Read replicas absorb read traffic; sharding splits writes.' },
          { label: 'Queue', detail: 'Slow side effects go to a queue. Workers retry with backoff and protect the API from spikes.' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'Capacity estimator',
        caption: 'Estimate peak QPS and database load after caching.',
        sliders: [
          { id: 'dau', label: 'Daily active users', min: 0.1, max: 50, step: 0.1, value: 2, unit: 'M' },
          { id: 'req', label: 'Requests per user per day', min: 5, max: 100, step: 5, value: 20, unit: '' },
          { id: 'peak', label: 'Peak multiplier', min: 2, max: 10, step: 1, value: 4, unit: '×' },
          { id: 'cache', label: 'Cache hit rate', min: 0, max: 95, step: 5, value: 80, unit: '%' },
        ],
        compute: (v: Record<string, number>) => {
          const avgQps = (v.dau * 1_000_000 * v.req) / 86400;
          const peakQps = avgQps * v.peak;
          const dbQps = peakQps * (1 - v.cache / 100);
          const servers = Math.max(1, Math.ceil(dbQps / 200));
          return [
            { label: 'Average QPS', value: Math.round(avgQps).toLocaleString('en-US'), tone: 'neutral', hint: 'DAU × requests per user ÷ 86,400 seconds' },
            { label: 'Peak QPS', value: Math.round(peakQps).toLocaleString('en-US'), tone: peakQps > 5000 ? 'warn' : 'good', hint: 'Average × peak multiplier' },
            { label: 'Database QPS', value: Math.round(dbQps).toLocaleString('en-US'), tone: dbQps < peakQps * 0.3 ? 'good' : 'warn', hint: 'Peak QPS × (1 − cache hit rate)' },
            { label: 'API servers at 200 QPS', value: String(servers), tone: 'neutral', hint: 'A rough starting point for horizontal scaling' },
          ];
        },
      },
      playground: {
        title: 'Estimate peak traffic',
        brief:
          'Write estimatePeakQps(dau, requestsPerUser, peakMultiplier). Return peak QPS rounded to the nearest integer, using peak = (dau × requestsPerUser ÷ 86,400) × peakMultiplier.',
        entry: 'estimatePeakQps',
        starter: `function estimatePeakQps(dau, requestsPerUser, peakMultiplier) {
  // Average = dau * requestsPerUser / 86400. Peak = average * peakMultiplier.
  return 0;
}`,
        solution: `function estimatePeakQps(dau, requestsPerUser, peakMultiplier) {
  return Math.round((dau * requestsPerUser * peakMultiplier) / 86400);
}`,
        tests: [
          { args: [1_000_000, 10, 3], expected: 347, label: 'One million users, ten requests, 3× peak' },
          { args: [100_000, 20, 5], expected: 116, label: 'Smaller user base with a sharper peak' },
          { args: [86_400, 1, 2], expected: 2, label: 'One request per user gives one average QPS' },
          { args: [250_000, 8, 2], expected: 46, label: 'Round to the nearest integer' },
        ],
        hint: 'Multiply first, divide by 86400, then Math.round the result.',
      },
      quiz: [
        {
          question: 'What should you clarify first in a system design interview?',
          options: [
            'Which cloud provider the company uses',
            'Functional requirements, scale, read/write mix and consistency needs',
            'The programming language for every service',
            'The exact database brand',
          ],
          answer: 1,
          explanation:
            'Requirements and constraints shape every later decision. Jumping to components without them is a common weak signal.',
        },
        {
          question: 'A read-heavy feed has 90% cache hit rate. What happens to database read load?',
          options: [
            'It stays the same',
            'It drops to about one tenth of the uncached read load',
            'It doubles because of cache writes',
            'It becomes zero',
          ],
          answer: 1,
          explanation:
            'Only cache misses reach the database. A 90% hit rate leaves about 10% of reads for the database, though invalidation and cold starts still matter.',
        },
      ],
    },
    {
      id: 'dsa-patterns',
      title: 'DSA Patterns That Pay',
      summary:
        'Most interview problems reuse a small set of patterns. Recognise the pattern first, then write the smallest correct solution and state its complexity.',
      minutes: 25,
      bullets: [
        'Arrays and strings: two pointers and sliding window turn O(n²) scans into O(n) passes.',
        'Hashing gives O(1) average lookup. Prefix sums answer range-sum queries quickly.',
        'Stacks handle matching and monotonic next-greater problems. Queues and heaps handle scheduling and top-k.',
        'Trees and graphs: traversals, BFS for shortest unweighted paths, DFS for components and cycles. Tries speed up prefix search; union-find tracks connected sets.',
        'Dynamic programming is recursion plus cached state. Define the state, transition and base case before writing code.',
      ],
      terms: [
        { term: 'Sliding window', def: 'A moving range [left, right] that avoids rescanning the same elements.' },
        { term: 'Monotonic stack', def: 'A stack kept in order to find next greater or smaller elements in linear time.' },
        { term: 'BFS', def: 'Breadth-first search: explore neighbours level by level.' },
        { term: 'Big-O', def: 'How runtime or memory grows with input size.' },
      ],
      lens: {
        early: 'Solve one problem per pattern and say the brute force, the better approach and the complexity out loud.',
        senior: 'State assumptions and edge cases early. Clean code and clear trade-offs matter more than typing speed.',
      },
      animation: {
        kind: 'flow',
        title: 'The interview loop',
        caption: 'A repeatable path from problem statement to tested code.',
        steps: [
          { label: 'Constraints', detail: 'Read input size and limits. n up to 100,000 suggests O(n log n) or better.' },
          { label: 'Pattern', detail: 'Name the pattern: sliding window, hash map, BFS, binary search on answer, DP.' },
          { label: 'Brute force', detail: 'Say the simple solution and its cost in one sentence. It anchors the discussion.' },
          { label: 'Optimise', detail: 'Use the pattern to remove repeated work. Explain why it is correct.' },
          { label: 'Test', detail: 'Run one normal case, one empty or single-element case and one tricky duplicate case.' },
          { label: 'Complexity', detail: 'State time and space. For the window problem: O(n) time and O(min(n, alphabet)) space.' },
        ],
      },
      example: {
        kind: 'window',
        title: 'Sliding window lab',
        caption: 'Step through the longest substring without repeating characters.',
        sample: 'abcabcbb',
      },
      playground: {
        title: 'Longest substring without repeats',
        brief:
          'Write longestUnique(s) returning the length of the longest substring without repeating characters. Aim for O(n) time with a sliding window and a map of the last seen index.',
        entry: 'longestUnique',
        starter: `function longestUnique(s) {
  // left = start of the current window.
  // lastSeen = map from character to its last index.
  return 0;
}`,
        solution: `function longestUnique(s) {
  let left = 0;
  let best = 0;
  const lastSeen = new Map();
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}`,
        tests: [
          { args: ['abcabcbb'], expected: 3, label: 'The best window is "abc"' },
          { args: ['bbbbb'], expected: 1, label: 'All identical characters' },
          { args: ['pwwkew'], expected: 3, label: 'The best window is "wke", not "pw" plus "kew"' },
          { args: ['dvdf'], expected: 3, label: 'Move left past the previous duplicate' },
          { args: ['abba'], expected: 2, label: 'An old duplicate outside the window is ignored' },
          { args: [''], expected: 0, label: 'Empty string returns zero' },
        ],
        hint: 'If the last seen index is before left, the duplicate is outside the window. Only move left when lastSeen[ch] >= left.',
      },
      quiz: [
        {
          question: 'What is the time complexity of a sliding-window solution where each character enters and leaves the window at most once?',
          options: ['O(n²)', 'O(n)', 'O(log n)', 'O(n log n)'],
          answer: 1,
          explanation:
            'Both pointers move only forward, so total work is linear in the input length.',
        },
        {
          question: 'In the longest-unique-substring problem, why check lastSeen[ch] >= left?',
          options: [
            'To ignore a repeated character that is already outside the current window',
            'To reset the answer to zero',
            'To sort the characters',
            'Because Map lookups are O(n)',
          ],
          answer: 0,
          explanation:
            'For input "abba", when the second "a" appears, the previous "a" is behind left. Moving left to it would shrink the window incorrectly.',
        },
      ],
    },
  ],
};
