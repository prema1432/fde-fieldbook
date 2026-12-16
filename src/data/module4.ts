import type { CourseModule } from './types';

export const module4: CourseModule = {
  id: 'advanced-retrieval-models',
  number: 4,
  title: 'Advanced Retrieval & Model Specialization',
  short: 'Advanced Retrieval',
  weeks: '3 weeks',
  description:
    'Handle messy questions with self-correcting retrieval, then fine-tune and serve your own model when hosted APIs are not an option.',
  projectName: 'Mini AI on Company Data',
  lens: {
    early: 'Learn the when first: prompts, RAG, fine-tuning and local models solve different problems. Then build one small local model.',
    senior: 'Own the build-versus-buy case: data residency, unit cost, quality gap and the eval that tells you when a smaller model is enough.',
  },
  story: {
    title: 'క్లయింట్ సర్వర్‌లోనే మోడల్',
    titleEn: 'The model stays inside the bank',
    minutes: 2,
    paragraphs: [
      'ఒక బ్యాంక్ తమ డేటాను బయటకు పంపదు. అందుకే అరుణ ఓపెన్ మోడల్‌ను బ్యాంక్ సర్వర్‌లోనే నడపాలనుకుంది. 13B మోడల్ FP16లో 24GB GPUకి సరిపోలేదు.',
      'ఆమె Q4_K_M క్వాంటైజేషన్ వాడింది. KV కాష్‌కు స్థలం వదిలి, మోడల్‌ను Ollamaతో లోకల్ APIగా అందించింది. కొన్ని ప్రశ్నల జవాబులు బాగా లేకపోవడంతో, చిన్న డేటాసెట్‌పై LoRA అడాప్టర్‌ను శిక్షణ ఇచ్చింది.',
      'మొత్తం వెయిట్లను మార్చకుండా కొన్ని మిలియన్ల పారామీటర్లే నేర్చుకున్నాయి. ప్రతి మార్పును హోస్టెడ్ మోడల్‌తో పోల్చి, ఖర్చు, లేటెన్సీ, క్వాలిటీని నివేదించింది.',
    ],
    example:
      'ఇన్-హౌస్ డాక్యుమెంట్ అసిస్టెంట్: 13B Q4 మోడల్ + LoRA; డేటా బ్యాంక్ నెట్‌వర్క్‌లోనే ఉంటుంది.',
    gloss:
      'A bank will not send data outside. A 13B model does not fit in 24GB at FP16, so Aruna uses Q4_K_M, leaves room for KV cache and serves through Ollama. A small LoRA adapter fixes weak spots, and every change is compared with the hosted baseline on quality, latency and cost.',
  },
  project: {
    name: 'Mini AI on Company Data',
    brief:
      'Adapt a small open model to one narrow task with your own examples. Serve it locally and prove with numbers where it beats or loses to a hosted model.',
    deliverables: [
      'A clean instruction dataset with a train/validation split',
      'A LoRA or QLoRA training run with hyperparameters and loss recorded',
      'A comparison table: quality, latency, VRAM and monthly cost versus a hosted model',
    ],
    doneWhen: [
      'The local model runs behind a simple API with no outbound data calls',
      'The report states one task where local wins and one where hosted still wins',
    ],
    angle: {
      early: 'Use a tiny dataset and a small model. The goal is to understand the pipeline, not to train a foundation model.',
      senior: 'Frame it as a client decision memo: data residency risk, break-even volume and the quality floor the model must clear.',
    },
  },
  topics: [
    {
      id: 'query-rewriting',
      title: 'Query Rewriting & Agentic RAG',
      summary:
        'Users ask messy questions. Rewrite the query, split multi-hop questions, and let a controller decide whether the retrieved evidence is enough.',
      minutes: 20,
      bullets: [
        'Rewrite vague or conversational queries into a clear search query. Use chat history only when it adds missing context.',
        'A multi-hop question needs several retrievals. Example: compare last year’s refund policy with this year’s, then list what changed.',
        'Self-correcting RAG adds a grader. If evidence is weak, rewrite and retry, or abstain. Always cap the loops.',
        'Agentic RAG is a workflow with a budget, not an excuse for an infinite loop. Log each attempt and its cost.',
      ],
      terms: [
        { term: 'Query rewrite', def: 'Turning a messy question into a clearer search query.' },
        { term: 'Multi-hop', def: 'A question that needs evidence from more than one step or source.' },
        { term: 'CRAG', def: 'Corrective RAG: grade retrieved evidence and correct the query when needed.' },
        { term: 'Abstain', def: 'Decline to answer when the evidence does not support a reliable reply.' },
      ],
      lens: {
        early: 'Start with a single rewrite step and a max of two retrieval attempts. Simple beats clever.',
        senior: 'Put a token and latency budget on every correction loop, and make abstention a tracked product metric.',
      },
      animation: {
        kind: 'loop',
        title: 'The self-correcting retrieval loop',
        caption: 'The agent keeps checking evidence until it is enough, or the budget runs out.',
        center: 'RAG loop',
        steps: [
          { label: 'Rewrite', detail: 'Turn "what about the other plan?" into "enterprise plan refund window".' },
          { label: 'Retrieve', detail: 'Search with the rewritten query and collect candidate passages.' },
          { label: 'Grade', detail: 'A grader checks whether the passages actually answer the question.' },
          { label: 'Enough?', detail: 'If yes, answer with citations. If no, rewrite once more within the budget.' },
          { label: 'Answer', detail: 'If attempts run out, abstain or ask one clarifying question.' },
        ],
      },
      example: {
        kind: 'choice',
        title: 'Route the question',
        caption: 'Pick a question shape to see what the retrieval controller should do next.',
        scenarios: [
          {
            label: 'Simple FAQ',
            desc: '"How do I reset my password?"',
            resultTitle: 'One hop is enough',
            tone: 'good',
            lines: [
              'Search: "reset password"',
              'Retrieve the top passages, answer with a link, stop.',
              'No rewrite needed. Extra steps only add latency.',
            ],
          },
          {
            label: 'Comparison',
            desc: '"How did the refund policy change since last year?"',
            resultTitle: 'Decompose into two searches',
            tone: 'neutral',
            lines: [
              'Hop 1: "refund policy 2026" → current window and exceptions.',
              'Hop 2: "refund policy 2025" → previous window and exceptions.',
              'Synthesise only the differences, with one citation per claim.',
            ],
          },
          {
            label: 'Ambiguous follow-up',
            desc: '"What about the other one?"',
            resultTitle: 'Rewrite from chat history first',
            tone: 'neutral',
            lines: [
              'History mentions the Starter plan, so the other one is likely Enterprise.',
              'Rewrite: "What is covered under the Enterprise plan?"',
              'If history is unclear, ask the user instead of guessing.',
            ],
          },
          {
            label: 'Weak evidence',
            desc: 'Retrieved passages mention the wrong plan',
            resultTitle: 'Retry once, then abstain',
            tone: 'warn',
            lines: [
              'Grader marks evidence as insufficient.',
              'Attempt 2 rewrites the query and retrieves again.',
              'Still weak? Answer: "I could not find this in the policy documents." Log the miss.',
            ],
          },
        ],
      },
      playground: {
        title: 'Cap the correction loop',
        brief:
          'Write canRetry({ attempt, maxAttempts, confidence, threshold }). Return true only when attempt < maxAttempts and confidence < threshold. Otherwise return false.',
        entry: 'canRetry',
        starter: `function canRetry({ attempt, maxAttempts, confidence, threshold }) {
  // Retry only while attempts remain AND confidence is below the bar.
  return false;
}`,
        solution: `function canRetry({ attempt, maxAttempts, confidence, threshold }) {
  return attempt < maxAttempts && confidence < threshold;
}`,
        tests: [
          { args: [{ attempt: 1, maxAttempts: 3, confidence: 0.5, threshold: 0.8 }], expected: true, label: 'Low confidence with budget left retries' },
          { args: [{ attempt: 3, maxAttempts: 3, confidence: 0.4, threshold: 0.8 }], expected: false, label: 'No retries after the attempt limit' },
          { args: [{ attempt: 0, maxAttempts: 2, confidence: 0.9, threshold: 0.8 }], expected: false, label: 'Confident evidence stops the loop' },
          { args: [{ attempt: 0, maxAttempts: 2, confidence: 0.8, threshold: 0.8 }], expected: false, label: 'A score exactly on the threshold is enough' },
        ],
        hint: 'A confidence that meets the threshold does not need a retry. Use strict less-than for confidence.',
      },
      quiz: [
        {
          question: 'What must every self-correcting RAG loop have?',
          options: [
            'A higher temperature on every retry',
            'A maximum attempt or cost budget and an abstain path',
            'A separate vector database for each retry',
            'Unlimited retries until the answer sounds good',
          ],
          answer: 1,
          explanation:
            'Loops can burn tokens and time. Cap attempts and cost, then abstain or escalate when the budget is spent.',
        },
        {
          question: 'A follow-up says "What about the other plan?" What is the first step?',
          options: [
            'Search for the literal phrase "other plan"',
            'Rewrite the query using the plan named in the chat history',
            'Answer from general knowledge',
            'Fine-tune a model on the conversation',
          ],
          answer: 1,
          explanation:
            'The reference is only meaningful with history. Rewrite it into a self-contained query, or ask the user if history is unclear.',
        },
      ],
    },
    {
      id: 'lora-finetuning',
      title: 'Fine-Tuning with LoRA & QLoRA',
      summary:
        'Fine-tuning teaches style, format and a narrow skill. LoRA makes it affordable by training small low-rank adapters instead of every weight.',
      minutes: 22,
      bullets: [
        'Try prompting and RAG first. Fine-tune when the model must follow a style, format or narrow behaviour that examples cannot teach reliably.',
        'LoRA freezes the base weights and learns two small matrices per target layer. QLoRA keeps the base in 4-bit and trains LoRA adapters.',
        'Data quality beats volume. A few hundred clean, consistent examples often beat thousands of noisy ones.',
        'Hold out a validation set and record loss, evals and settings with a tool like Weights & Biases. DPO and distillation are later alignment steps.',
      ],
      terms: [
        { term: 'LoRA', def: 'Low-Rank Adaptation: small trainable matrices added to a frozen model.' },
        { term: 'QLoRA', def: 'LoRA on top of a 4-bit quantized base model to save GPU memory.' },
        { term: 'PEFT', def: 'Hugging Face tools for parameter-efficient fine-tuning methods.' },
        { term: 'DPO', def: 'Direct Preference Optimization: training on preferred versus rejected answers.' },
      ],
      lens: {
        early: 'Understand the shape: freeze the base, train a small adapter, evaluate. You do not need to derive the math.',
        senior: 'Ask what behaviour must change and how you will prove it did. Most “fine-tuning” requests are really prompt, RAG or data-quality problems.',
      },
      animation: {
        kind: 'flow',
        title: 'LoRA in one picture',
        caption: 'The base stays frozen. Small adapters learn the new behaviour.',
        steps: [
          { label: 'Base model', detail: 'Keep the original weights frozen. No full-model gradient updates.' },
          { label: 'Add adapters', detail: 'Insert low-rank matrices A and B into chosen layers. Train only those.' },
          { label: 'Train', detail: 'Show input and ideal output pairs. Monitor loss on a held-out validation set.' },
          { label: 'Evaluate', detail: 'Compare with the prompt-only and RAG baselines on the same test set.' },
          { label: 'Serve', detail: 'Keep the small adapter beside the base, or merge it for simpler deployment.' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'LoRA parameter lab',
        caption: 'A simplified estimate for attention projections. See why adapters are cheap to train.',
        sliders: [
          { id: 'd', label: 'Hidden size (d)', min: 512, max: 8192, step: 512, value: 4096, unit: '' },
          { id: 'r', label: 'LoRA rank (r)', min: 4, max: 64, step: 4, value: 16, unit: '' },
          { id: 'layers', label: 'Transformer layers', min: 4, max: 64, step: 4, value: 32, unit: '' },
          { id: 'modules', label: 'Target modules per layer', min: 1, max: 4, step: 1, value: 2, unit: '' },
        ],
        compute: (v: Record<string, number>) => {
          const adapter = 2 * v.d * v.r * v.modules * v.layers;
          const full = v.d * v.d * v.layers;
          const pct = (adapter / full) * 100;
          return [
            { label: 'Trainable adapter params', value: adapter.toLocaleString('en-US'), tone: 'good', hint: '2 × d × r per target module, across layers' },
            { label: 'Full fine-tune params', value: (full / 1_000_000).toFixed(1) + 'M', tone: 'neutral', hint: 'Roughly d² per layer for these projections' },
            { label: 'Share trained', value: pct.toFixed(2) + '%', tone: pct < 3 ? 'good' : 'warn', hint: 'Lower means less optimizer memory and smaller checkpoints' },
          ];
        },
      },
      playground: {
        title: 'Size a LoRA adapter',
        brief:
          'Write loraParams(d, r, layers, modules). Return the total number of adapter parameters using 2 × d × r × modules per layer, multiplied by layers.',
        entry: 'loraParams',
        starter: `function loraParams(d, r, layers, modules) {
  // 2 * d * r per module, times modules, times layers.
  return 0;
}`,
        solution: `function loraParams(d, r, layers, modules) {
  return 2 * d * r * modules * layers;
}`,
        tests: [
          { args: [4096, 16, 32, 2], expected: 8388608, label: '7B-style estimate with rank 16' },
          { args: [8192, 8, 32, 4], expected: 16777216, label: 'Larger width with smaller rank' },
          { args: [1024, 4, 16, 1], expected: 131072, label: 'Small model and one target module' },
        ],
        hint: 'Multiply in any order. The factors are 2, d, r, modules and layers.',
      },
      quiz: [
        {
          question: 'What does LoRA freeze during fine-tuning?',
          options: [
            'The tokenizer only',
            'The original base-model weights, while training small adapter matrices',
            'The validation set',
            'All layers except the embedding table',
          ],
          answer: 1,
          explanation:
            'LoRA keeps the base weights fixed and trains low-rank adapters. That cuts trainable parameters, optimizer memory and checkpoint size.',
        },
        {
          question: 'The client wants the model to cite current internal policies. What should you try first?',
          options: [
            'Full fine-tuning on all policies',
            'RAG over the policy documents, then fine-tuning only if style or format still fails',
            'Training a model from scratch',
            'Raising the temperature',
          ],
          answer: 1,
          explanation:
            'Changing facts are a retrieval problem. Fine-tuning is better for behaviour and format and must be re-run whenever policies change.',
        },
      ],
    },
    {
      id: 'local-inference',
      title: 'Local Models & Quantization',
      summary:
        'You often cannot send client data to a hosted API. Learn to run open models locally, quantize them and choose the smallest model that clears the quality bar.',
      minutes: 20,
      bullets: [
        'Ollama is a quick way to serve open models behind a local HTTP API. Treat it like any dependency: pin versions and monitor it.',
        'Quantization stores weights with fewer bits. Q4_K_M is a common quality/size trade-off; Q8_0 is larger and closer to the original.',
        'Model memory is not just weights. Leave room for the KV cache, longer context and runtime overhead.',
        'Choose a model with evals, not vibes. Compare answer quality, tokens per second, VRAM and monthly cost on your own test set.',
      ],
      terms: [
        { term: 'GGUF', def: 'A file format for quantized models used by llama.cpp and Ollama.' },
        { term: 'Q4_K_M', def: 'A popular 4-bit quantization that mixes formats for a good size/quality balance.' },
        { term: 'KV cache', def: 'Memory used to store attention state for the current context.' },
        { term: 'Ollama', def: 'A local model runner that exposes an HTTP API.' },
      ],
      lens: {
        early: 'Run one 7B model locally. Change the context length and watch memory grow.',
        senior: 'Model capacity in GPUs per concurrent user, not just “does it fit”. Context length and concurrency drive the bill.',
      },
      animation: {
        kind: 'flow',
        title: 'Quantize and serve locally',
        caption: 'Smaller weights, a local API, and a head-to-head eval against the hosted baseline.',
        steps: [
          { label: 'Pick model', detail: 'Choose an open model family and size that fits the data-residency rule.' },
          { label: 'Quantize', detail: 'Convert weights to GGUF at 4 or 8 bits. Check quality loss on your tasks.' },
          { label: 'Load', detail: 'Ollama loads the model and reserves memory for KV cache and context.' },
          { label: 'Serve', detail: 'Expose an OpenAI-compatible local endpoint inside the client network.' },
          { label: 'Evaluate', detail: 'Compare against the hosted baseline on quality, latency and monthly cost.' },
        ],
      },
      example: {
        kind: 'calc',
        title: 'Will it fit?',
        caption: 'A rough VRAM planner. Always confirm with the real runtime and context length.',
        sliders: [
          { id: 'params', label: 'Model size', min: 3, max: 70, step: 1, value: 13, unit: 'B' },
          { id: 'bits', label: 'Bits per weight', min: 4, max: 16, step: 4, value: 4, unit: ' bit' },
          { id: 'context', label: 'Context window', min: 4, max: 64, step: 4, value: 8, unit: 'K tok' },
        ],
        compute: (v: Record<string, number>) => {
          const weights = (v.params * v.bits) / 8;
          const runtime = 1 + v.context * 0.02;
          const total = weights + runtime;
          const fits = total <= 8 ? 'Fits an 8GB GPU' : total <= 16 ? 'Needs a 16GB GPU' : total <= 24 ? 'Needs a 24GB GPU' : total <= 48 ? 'Needs a 48GB GPU' : 'Needs 80GB or multiple GPUs';
          return [
            { label: 'Weights', value: weights.toFixed(1) + ' GB', tone: 'neutral', hint: 'params × bits ÷ 8' },
            { label: 'KV cache + runtime', value: '~' + runtime.toFixed(1) + ' GB', tone: 'warn', hint: 'Grows with context and concurrency' },
            { label: 'Total planning estimate', value: total.toFixed(1) + ' GB', tone: total <= 24 ? 'good' : 'warn', hint: 'Add more headroom for longer prompts and batching' },
            { label: 'Hardware verdict', value: fits, tone: total <= 24 ? 'good' : 'warn', hint: 'A planning check, not a benchmark' },
          ];
        },
      },
      playground: {
        title: 'Fit a quantized model',
        brief:
          'Write fitsGpu(paramsB, bits, gpuGB, overheadGB). Return true when the weight size in GB (paramsB × bits ÷ 8) plus overheadGB is less than or equal to gpuGB.',
        entry: 'fitsGpu',
        starter: `function fitsGpu(paramsB, bits, gpuGB, overheadGB) {
  // weights = paramsB * bits / 8; compare weights + overheadGB with gpuGB.
  return false;
}`,
        solution: `function fitsGpu(paramsB, bits, gpuGB, overheadGB) {
  const weightsGB = (paramsB * bits) / 8;
  return weightsGB + overheadGB <= gpuGB;
}`,
        tests: [
          { args: [7, 4, 8, 1.5], expected: true, label: 'A 7B Q4 model fits an 8GB card' },
          { args: [70, 4, 40, 4], expected: true, label: 'A 70B Q4 model is tight but fits 40GB here' },
          { args: [13, 16, 24, 4], expected: false, label: 'A 13B FP16 model does not fit 24GB with 4GB overhead' },
          { args: [8, 4, 6, 2], expected: true, label: 'Exactly at the limit is allowed' },
        ],
        hint: 'Do not forget the overhead. Exactly equal to gpuGB counts as fitting.',
      },
      quiz: [
        {
          question: 'A 13B model at FP16 needs roughly how much memory for weights alone?',
          options: ['3.25 GB', '13 GB', '26 GB', '52 GB'],
          answer: 2,
          explanation:
            'FP16 uses 2 bytes per parameter: 13B × 2 bytes = 26GB for weights before KV cache and overhead.',
        },
        {
          question: 'Why prefer Q4_K_M over Q8_0 for a tight GPU?',
          options: [
            'It always gives higher quality',
            'It uses fewer bits per weight, so the model is smaller and leaves room for the KV cache',
            'It removes the need for evaluation',
            'It runs only on CPUs',
          ],
          answer: 1,
          explanation:
            'Four-bit quantization cuts weight memory by about half versus 8-bit. Check the quality loss on your own evals before choosing.',
        },
      ],
    },
  ],
};
