import type { CourseModule } from './types';

export const module3: CourseModule = {
  id: 'rag-systems',
  number: 3,
  title: 'LLM Mastery & RAG Systems',
  short: 'RAG Systems',
  weeks: '5 weeks',
  description:
    'Move from prompting to architecting. Decide where LLMs break, ground answers in your own data, and measure accuracy, latency and cost.',
  projectName: 'Enterprise Knowledge Copilot',
  lens: {
    early: 'This is the heart of applied AI. Get one real document set working end to end, then improve retrieval.',
    senior: 'Treat RAG as a search product. Retrieval quality, evaluation and cost per answer decide whether the pilot survives.',
  },
  story: {
    title: 'తప్పు జవాబు ఇచ్చిన ఛాట్‌బాట్',
    titleEn: 'The chatbot that answered with confidence',
    minutes: 2,
    paragraphs: [
      'ఒక ఇన్సూరెన్స్ కంపెనీలో ఉద్యోగులు పాలసీల గురించి అడగడానికి ఛాట్‌బాట్ కావాలన్నారు. మొదటి డెమోలో అది "రీఫండ్ విండో 30 రోజులు" అని చెప్పింది. అసలు పాలసీలో అది 45 రోజులు.',
      'అరుణ మోడల్‌ను నిందించలేదు. సమస్యను చూసింది: మోడల్‌కు పాలసీ డాక్యుమెంట్ ఇవ్వలేదు. ఆమె PDFలను శుభ్రంగా పార్స్ చేసి, సెక్షన్ పేర్లతో చంక్‌లుగా విభజించి, ఎంబెడ్డింగ్స్‌తో ఇండెక్స్ చేసింది.',
      'ప్రతి జవాబుకు సోర్స్ నంబర్ పెట్టింది. 60 గోల్డెన్ ప్రశ్నలతో రీకాల్, ఫెయిత్‌ఫుల్‌నెస్ కొలిచింది. రీర్యాంకర్ పెట్టిన తర్వాత తప్పు జవాబులు తగ్గాయి. సమాధానం దొరకని చోట "నాకు సరిపోయిన సమాచారం లేదు" అని చెప్పడం నేర్పింది.',
    ],
    example:
      'ఎంటర్‌ప్రైజ్ నాలెడ్జ్ కోపైలట్: పాలసీ PDF నుంచి సైటేషన్‌తో జవాబు, తెలియకపోతే "సమాచారం లేదు".',
    gloss:
      'A confident wrong answer exposes a missing step: the model had no policy document. Clean parsing, section-aware chunks, embeddings, citations, reranking and a 60-question golden set reduce errors and allow an honest "I do not know".',
  },
  project: {
    name: 'Enterprise Knowledge Copilot',
    brief:
      'Index a set of policy documents and answer employee questions with citations. Refuse when the retrieved evidence is weak.',
    deliverables: [
      'An ingestion script that parses, chunks and indexes documents with metadata',
      'A search endpoint that returns top passages with source and section',
      'A 20-question evaluation sheet with recall, faithfulness and latency',
    ],
    doneWhen: [
      'Every answer shows at least one citation or an explicit refusal',
      'The golden-set pass rate is measured before and after adding reranking',
    ],
    angle: {
      early: 'Use one document type and 20 questions. Get the full path working before tuning chunk size.',
      senior: 'Define the quality gate, per-answer cost target and access-control model. Decide what must never be answered without a citation.',
    },
  },
  topics: [
    {
      id: 'grounded-rag',
      title: 'Grounded Answers with RAG',
      summary:
        'RAG gives the model an open-book exam. Retrieve relevant passages first, then require the answer to cite what it used.',
      minutes: 20,
      bullets: [
        'A model’s confident tone is not evidence. Without your data it falls back to patterns from training.',
        'RAG adds knowledge at request time. Fine-tuning changes behaviour and style; it is a poor database for changing facts.',
        'The core loop is retrieve, augment, generate. The answer should cite passage IDs or refuse when evidence is missing.',
        'RAG is not the answer for every task. Exact calculations, permissions and fixed workflows belong in deterministic code.',
      ],
      terms: [
        { term: 'Grounding', def: 'Tying an answer to specific retrieved evidence.' },
        { term: 'Hallucination', def: 'A fluent claim that is not supported by facts or sources.' },
        { term: 'RAG', def: 'Retrieval-Augmented Generation: fetch evidence, then generate an answer.' },
        { term: 'Refusal', def: 'An explicit "not enough information" reply when evidence is weak.' },
      ],
      lens: {
        early: 'Remember the order: retrieve first, generate second. Add citations from day one.',
        senior: 'Challenge the use case. If the answer needs a calculation or a permission check, RAG alone is the wrong architecture.',
      },
      animation: {
        kind: 'flow',
        title: 'The RAG pipeline',
        caption: 'Evidence enters before the model writes. Citations leave with the answer.',
        steps: [
          { label: 'Question', detail: 'An employee asks: "What is the refund window for enterprise plans?"' },
          { label: 'Embed query', detail: 'The question becomes a vector that points to similar meaning, not just shared words.' },
          { label: 'Search', detail: 'The vector index returns candidate passages with source, section and permissions.' },
          { label: 'Top-k', detail: 'A small set of passages is selected. Too many passages add noise and cost.' },
          { label: 'Generate', detail: 'The prompt shows only those passages and asks for an answer with citation IDs.' },
          { label: 'Cited answer', detail: 'The reply states "45 days [Policy v2 §4.2]" or refuses if the evidence is missing.' },
        ],
      },
      example: {
        kind: 'choice',
        title: 'Open book or closed book?',
        caption: 'Pick a scenario to compare an ungrounded answer with a grounded one.',
        scenarios: [
          {
            label: 'No retrieval',
            desc: 'Model answers from memory only',
            resultTitle: 'Sounds right, may be wrong',
            tone: 'bad',
            lines: [
              'Question: What is the refund window for enterprise plans?',
              'Answer: "Usually 30 days." No source. The real policy says 45 days.',
              'This is a hallucination caused by missing evidence, not a broken model.',
            ],
          },
          {
            label: 'Retrieval works',
            desc: 'Top passage goes into the prompt',
            resultTitle: 'Answer is tied to evidence',
            tone: 'good',
            lines: [
              'Retrieved: Policy v2 §4.2 — "Enterprise plans: 45 days from invoice date."',
              'Answer: "45 days from the invoice date [Policy v2 §4.2]."',
              'A reviewer can click the citation and check the claim in seconds.',
            ],
          },
          {
            label: 'Weak retrieval',
            desc: 'Top passages are unrelated',
            resultTitle: 'Refuse instead of guessing',
            tone: 'warn',
            lines: [
              'Retrieved passages only discuss starter plans and seat limits.',
              'Answer: "I do not have enough information in the provided policies."',
              'A useful refusal is a feature. It is also a signal to improve retrieval.',
            ],
          },
        ],
      },
      playground: {
        title: 'Answer only from evidence',
        brief:
          'Write groundedAnswer(question, passages). Each passage is { id, text }. If passages is empty, return { answer: "I do not have enough information.", citations: [] }. Otherwise return { answer: passages[0].text, citations: [passages[0].id] }. Keep the exact key order shown.',
        entry: 'groundedAnswer',
        starter: `function groundedAnswer(question, passages) {
  // Return a cited answer, or refuse when there are no passages.
  return { answer: '', citations: [] };
}`,
        solution: `function groundedAnswer(question, passages) {
  if (!passages || passages.length === 0) {
    return { answer: 'I do not have enough information.', citations: [] };
  }
  return { answer: passages[0].text, citations: [passages[0].id] };
}`,
        tests: [
          {
            args: [
              'What is the enterprise refund window?',
              [{ id: 'policy-4.2', text: 'Enterprise plans: 45 days from invoice date.' }],
            ],
            expected: {
              answer: 'Enterprise plans: 45 days from invoice date.',
              citations: ['policy-4.2'],
            },
            label: 'An evidence-backed answer includes its citation',
          },
          {
            args: ['What is the refund window?', []],
            expected: { answer: 'I do not have enough information.', citations: [] },
            label: 'No evidence produces a clear refusal',
          },
          {
            args: [
              'When is the deadline?',
              [
                { id: 'doc-a', text: 'The deadline is 15 March.' },
                { id: 'doc-b', text: 'Another passage.' },
              ],
            ],
            expected: { answer: 'The deadline is 15 March.', citations: ['doc-a'] },
            label: 'The top passage is cited',
          },
        ],
        hint: 'Check passages.length first. An empty array is falsy only when you handle it explicitly.',
      },
      quiz: [
        {
          question: 'Which problem is RAG best suited to solve?',
          options: [
            'Answers must use the company’s latest internal policies',
            'The model must always format dates the same way',
            'The task is a fixed tax calculation',
            'The team needs lower latency on a static classification task',
          ],
          answer: 0,
          explanation:
            'RAG adds current, private knowledge at request time. Fixed calculations and strict formatting are better handled by code or examples.',
        },
        {
          question: 'Retrieval returns only unrelated passages. What should a grounded assistant do?',
          options: [
            'Answer from general knowledge and hide the sources',
            'Refuse or ask for clarification because the evidence is not enough',
            'Lower the temperature',
            'Repeat the question to the vector database',
          ],
          answer: 1,
          explanation:
            'Grounding means the evidence sets the limit. A clear refusal is safer than a fluent guess.',
        },
      ],
    },
    {
      id: 'chunks-embeddings',
      title: 'Ingestion, Chunks & Embeddings',
      summary:
        'Retrieval quality is decided before the model runs. Parse cleanly, chunk with care, embed, and combine vector and keyword search.',
      minutes: 22,
      bullets: [
        'Parsing is half the job. Keep headings, tables and page numbers so a chunk can be traced back.',
        'Chunk by meaning where possible. A useful starting range is 300–800 tokens with a small overlap.',
        'Attach metadata: source, section, version, access group and updated date. Filter on it before vector search.',
        'Hybrid search combines dense embeddings with keyword matching. It helps with product codes, names and exact phrases.',
      ],
      terms: [
        { term: 'Embedding', def: 'A vector of numbers that represents the meaning of text.' },
        { term: 'Vector database', def: 'A store that finds nearby vectors quickly.' },
        { term: 'Chunk', def: 'A passage small enough to retrieve and fit in the prompt.' },
        { term: 'Hybrid search', def: 'A blend of semantic vector search and keyword search.' },
      ],
      lens: {
        early: 'Inspect chunks by eye before you index them. If a chunk makes no sense to you, it will not help retrieval.',
        senior: 'Design metadata and access filters with the security team. Retrieval must never surface documents the user cannot open.',
      },
      animation: {
        kind: 'flow',
        title: 'From PDF to searchable chunks',
        caption: 'Clean input and rich metadata make retrieval reliable.',
        steps: [
          { label: 'Parse', detail: 'Extract text, headings, tables and page numbers from PDFs, docs and wikis.' },
          { label: 'Clean', detail: 'Remove repeated headers, broken line breaks and boilerplate footers.' },
          { label: 'Chunk', detail: 'Split on headings and paragraph boundaries. Keep a small overlap.' },
          { label: 'Embed', detail: 'Turn each chunk into a vector. Store the original text next to it.' },
          { label: 'Index', detail: 'Add source, section, version and access group so search can filter.' },
          { label: 'Query', detail: 'Embed the question and combine vector and keyword matches.' },
        ],
      },
      example: {
        kind: 'chunk',
        title: 'Chunk tuner',
        caption: 'Move chunk size and overlap. Watch the passage boundaries change.',
      },
      playground: {
        title: 'Rank chunks by similarity',
        brief:
          'Write topChunks(queryVec, chunks, k). Each chunk is { id, vec }. Compute the dot product of queryVec and chunk.vec, sort chunks from highest score to lowest, and return the ids of the first k. Keep the original order when scores tie. Use score = a[0]*b[0] + a[1]*b[1] + a[2]*b[2].',
        entry: 'topChunks',
        starter: `function topChunks(queryVec, chunks, k) {
  // Score each chunk, sort high to low, return up to k ids.
  return [];
}`,
        solution: `function topChunks(queryVec, chunks, k) {
  const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
  return chunks
    .map((chunk, index) => ({ id: chunk.id, score: dot(queryVec, chunk.vec), index }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, k)
    .map((item) => item.id);
}`,
        tests: [
          {
            args: [
              [1, 0, 0],
              [
                { id: 'policy', vec: [0.9, 0.1, 0] },
                { id: 'pricing', vec: [0.1, 0.9, 0] },
                { id: 'refund', vec: [0.8, 0.2, 0] },
              ],
              2,
            ],
            expected: ['policy', 'refund'],
            label: 'The two closest vectors return first',
          },
          {
            args: [
              [0, 1, 0],
              [
                { id: 'a', vec: [1, 0, 0] },
                { id: 'b', vec: [0, 0.5, 0] },
                { id: 'c', vec: [0, 0.5, 0] },
              ],
              2,
            ],
            expected: ['b', 'c'],
            label: 'Ties keep their original order',
          },
          {
            args: [[1, 1, 0], [{ id: 'only', vec: [1, 1, 0] }], 5],
            expected: ['only'],
            label: 'Asking for more than exists returns what is available',
          },
        ],
        hint: 'Map chunks to { id, score, index }, sort by score then index, then slice and map to ids.',
      },
      quiz: [
        {
          question: 'Why attach section and access-group metadata to every chunk?',
          options: [
            'To make the embedding model run faster',
            'To filter results and show a traceable citation',
            'To remove the need for chunking',
            'To avoid storing the original text',
          ],
          answer: 1,
          explanation:
            'Metadata drives permission filters, incremental updates and citations. The embedding alone cannot tell you where a passage came from or who may read it.',
        },
        {
          question: 'A user searches for invoice code "INV-9042". Which addition helps most?',
          options: [
            'Larger embeddings',
            'Hybrid search with a keyword match',
            'Higher LLM temperature',
            'A longer system prompt',
          ],
          answer: 1,
          explanation:
            'Exact codes and rare tokens are where keyword search shines. Hybrid search adds it to semantic retrieval.',
        },
      ],
    },
    {
      id: 'rag-evaluation',
      title: 'Rerank, Cite & Evaluate',
      summary:
        'A demo needs one good answer. Production needs a measured rate. Add reranking, citation checks and a golden set that catches regressions.',
      minutes: 22,
      bullets: [
        'Two-stage retrieval works well: fetch 20–50 candidates cheaply, then rerank them with a cross-encoder.',
        'Measure the parts separately: did we retrieve the right passage, and did the answer use it faithfully?',
        'A golden set of real questions with expected sources is your regression suite. Run it on every retrieval or prompt change.',
        'Track latency, token cost and refusal rate beside quality. A better answer that costs three times more is a trade-off to discuss.',
      ],
      terms: [
        { term: 'Reranker', def: 'A model that reorders candidate passages by reading query and passage together.' },
        { term: 'Recall@k', def: 'The share of questions where a correct source appears in the top k.' },
        { term: 'Faithfulness', def: 'The share of answer claims supported by the retrieved evidence.' },
        { term: 'Golden set', def: 'A fixed set of real questions with known good answers or sources.' },
      ],
      lens: {
        early: 'Build a 20-question sheet in a spreadsheet. Measure before and after every change.',
        senior: 'Make the golden set a release gate. Report quality, p95 latency, cost per answer and refusal rate as one scorecard.',
      },
      animation: {
        kind: 'bars',
        title: 'Two-stage retrieval',
        caption: 'Fetch a wide candidate pool, then let the reranker choose the top three.',
        steps: [
          { label: 'Candidate pool', detail: 'Vector and keyword search return ten passages. Some relevant ones sit low in the list.' },
          { label: 'Rerank', detail: 'A cross-encoder reads the question with each passage and reorders by true relevance.' },
          { label: 'Prompt top 3', detail: 'Only the strongest three go to the model. Less noise, fewer tokens, better citations.' },
        ],
        items: [
          { label: 'Policy v2 §4.2', value: 94, note: 'Refund window' },
          { label: 'Policy v1 §4.1', value: 71, note: 'Old version' },
          { label: 'Billing FAQ', value: 86, note: 'Invoice dates' },
          { label: 'Refund request form', value: 82, note: 'Process steps' },
          { label: 'Starter plan terms', value: 38, note: 'Wrong plan' },
          { label: 'Seat upgrade guide', value: 31, note: 'Off-topic' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'RAG scoreboard',
        caption: 'A simple model: pass rate is recall multiplied by faithfulness.',
        sliders: [
          { id: 'questions', label: 'Golden questions', min: 20, max: 500, step: 10, value: 60, unit: '' },
          { id: 'recall', label: 'Recall@k', min: 50, max: 100, step: 1, value: 85, unit: '%' },
          { id: 'faith', label: 'Faithfulness', min: 50, max: 100, step: 1, value: 92, unit: '%' },
          { id: 'latency', label: 'Avg latency', min: 400, max: 6000, step: 100, value: 1800, unit: ' ms' },
        ],
        compute: (v: Record<string, number>) => {
          const passRate = (v.recall / 100) * (v.faith / 100);
          const passed = Math.round(v.questions * passRate);
          const failed = v.questions - passed;
          return [
            { label: 'Usable answers', value: Math.round(passRate * 100) + '%', tone: passRate >= 0.85 ? 'good' : passRate >= 0.72 ? 'warn' : 'bad', hint: `${passed} of ${v.questions} questions pass both checks` },
            { label: 'Questions still failing', value: String(failed), tone: failed > 8 ? 'warn' : 'neutral', hint: 'Each failure is a retrieval or grounding bug to inspect' },
            { label: 'Latency verdict', value: v.latency <= 2500 ? 'Inside 2.5s target' : 'Over 2.5s target', tone: v.latency <= 2500 ? 'good' : 'bad', hint: 'Compare with the product target, not a generic rule' },
          ];
        },
      },
      playground: {
        title: 'Supported-claim ratio',
        brief:
          'Write faithfulness(claims, supportedIds). Each claim is { text, sources } where sources is an array of ids. A claim is supported when at least one of its sources is in supportedIds. Return supported ÷ total rounded to 2 decimals. Return 1 when there are no claims.',
        entry: 'faithfulness',
        starter: `function faithfulness(claims, supportedIds) {
  // A claim passes if any of its sources is in supportedIds.
  return 0;
}`,
        solution: `function faithfulness(claims, supportedIds) {
  if (claims.length === 0) return 1;
  const ok = claims.filter((claim) =>
    claim.sources.some((source) => supportedIds.includes(source)),
  ).length;
  return Number((ok / claims.length).toFixed(2));
}`,
        tests: [
          {
            args: [[{ text: 'Window is 45 days', sources: ['policy-4.2'] }, { text: 'Applies to enterprise', sources: ['policy-4.2'] }], ['policy-4.2']],
            expected: 1,
            label: 'Every claim has a supported source',
          },
          {
            args: [
              [
                { text: 'Window is 45 days', sources: ['policy-4.2'] },
                { text: 'No approval is needed', sources: ['old-wiki'] },
              ],
              ['policy-4.2'],
            ],
            expected: 0.5,
            label: 'One unsupported claim cuts faithfulness in half',
          },
          {
            args: [[], ['policy-4.2']],
            expected: 1,
            label: 'No claims means nothing is unsupported',
          },
          {
            args: [[{ text: 'Cite either source', sources: ['a', 'b'] }], ['b']],
            expected: 1,
            label: 'One supporting source is enough',
          },
        ],
        hint: 'Use claim.sources.some(...) inside filter, then ok / claims.length.',
      },
      quiz: [
        {
          question: 'Your retriever finds the right passage only 60% of the time. The answer model is faithful. What is the main bottleneck?',
          options: ['The LLM temperature', 'Retrieval quality', 'The streaming speed', 'The JSON schema'],
          answer: 1,
          explanation:
            'If the right evidence never reaches the prompt, a faithful model can only refuse or answer from the wrong passage. Fix ingestion, chunking, search or reranking.',
        },
        {
          question: 'What is a cross-encoder reranker used for?',
          options: [
            'Generating the final answer',
            'Reordering a candidate pool by reading the query and each passage together',
            'Embedding PDFs faster',
            'Replacing the vector database',
          ],
          answer: 1,
          explanation:
            'A cross-encoder is slower per pair but more accurate. Apply it to a small candidate pool before generation.',
        },
      ],
    },
  ],
};
