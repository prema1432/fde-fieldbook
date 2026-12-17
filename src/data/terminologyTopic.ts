import type { Topic } from './types';

export const terminologyTopic: Topic = {
  id: 'ai-terminology',
  title: 'AI Terminology: Most-Used Words Explained',
  summary:
    'A practical glossary for AI conversations. Learn the most-used AI words, what each one means in plain English, and where it fits in a real workflow.',
  minutes: 20,
  bullets: [
    'Model, LLM and inference: the model is the trained pattern engine, an LLM is a language-focused model, and inference is one run that produces an answer.',
    'Prompt, context window and token: the prompt is your instruction, tokens are how the model counts text, and the context window is the maximum text it can read at one time.',
    'Embedding, vector database, chunking and RAG: embeddings turn meaning into numbers, a vector database searches those numbers, chunking splits source text, and RAG brings the best passages to the model before it answers.',
    'Agent, tool call and function calling: an agent plans steps, and a tool call is a structured request from the model for your code to fetch data or perform an action.',
    'Fine-tuning, temperature, hallucination, eval and guardrail: fine-tuning teaches style or task behaviour, temperature controls variation, a hallucination is a confident wrong answer, an eval is a repeatable quality test, and a guardrail blocks unsafe or invalid input and output.',
  ],
  terms: [
    { term: 'AI (Artificial Intelligence)', def: 'Software that performs tasks that normally need human judgment, such as reading text, answering questions or recognising an image.' },
    { term: 'Machine learning (ML)', def: 'A way to build software from examples instead of writing every rule by hand.' },
    { term: 'Model', def: 'The trained pattern engine that reads input and produces output.' },
    { term: 'LLM (Large Language Model)', def: 'A model trained on large amounts of text to understand and generate language.' },
    { term: 'Token', def: 'A small piece of text, such as a word or part of a word, that the model reads as one unit.' },
    { term: 'Prompt', def: 'The instruction and context you give the model for one task.' },
    { term: 'Context window', def: 'The maximum amount of text and history the model can read at one time.' },
    { term: 'Embedding', def: 'A list of numbers that represents the meaning of text so a computer can compare it.' },
    { term: 'Vector database', def: 'A database that stores embeddings and finds the closest matches for a query.' },
    { term: 'Chunking', def: 'Splitting a long document into smaller passages before indexing or retrieval.' },
    { term: 'RAG (Retrieval-Augmented Generation)', def: 'A pattern that fetches relevant source text first, then gives that text to the model so the answer is grounded.' },
    { term: 'Agent', def: 'An AI system that plans steps, chooses tools and repeats until it finishes a task.' },
    { term: 'Tool call / Function calling', def: 'A structured request from the model to run a function or fetch data. Your code decides whether to run it.' },
    { term: 'Fine-tuning', def: 'Training a model further on your own examples so it learns a style, format or task better.' },
    { term: 'Inference', def: 'One run of a trained model that produces an output.' },
    { term: 'Hallucination', def: 'A confident answer that is wrong or not supported by the source.' },
    { term: 'Eval', def: 'A repeatable test set that measures quality before and after a change.' },
    { term: 'Guardrail', def: 'A rule or check that limits unsafe or invalid input and output.' },
    { term: 'Temperature', def: 'A setting that controls how random or varied the model output is. Lower is steadier.' },
    { term: 'Multimodal', def: 'A model that can read more than one type of input, such as text, images or audio.' },
    { term: 'Streaming', def: 'Sending the answer in small pieces as it arrives instead of waiting for the full reply.' },
    { term: 'Latency', def: 'The time a request takes from send to answer.' },
  ],
  lens: {
    early: 'Do not memorise the words in one sitting. Learn five words, write one example sentence for each, then use those words in the next lesson.',
    senior: 'Use this topic to align language with clients and teams. Define each term once, then tie it to cost, risk, latency or delivery scope.',
  },
  animation: {
    kind: 'flow',
    title: 'How to learn an AI word',
    caption: 'A term sticks when you connect the word, the plain meaning and one real example.',
    steps: [
      { label: 'Word', detail: 'Start with a word you hear in AI meetings, such as token, RAG or agent.' },
      { label: 'Plain meaning', detail: 'Say the meaning in one simple sentence. Remove the buzzwords.' },
      { label: 'Example', detail: 'Attach a real example: a user question, a source document or a tool call.' },
      { label: 'Where it fits', detail: 'Place the word in the workflow: input, retrieval, model, tool, output or quality check.' },
      { label: 'Use it', detail: 'Use the word correctly once in your own sentence. That is how it moves from memory to practice.' },
    ],
  },
  example: {
    kind: 'choice',
    title: 'Match the AI word to its job',
    caption: 'Select a word. Read the plain meaning and the workflow example.',
    mode: 'options',
    scenarios: [
      {
        label: 'LLM',
        desc: 'The word people use for the model itself',
        resultTitle: 'LLM = Large Language Model',
        lines: [
          'It reads text as tokens and predicts the next token.',
          'Use this word when you talk about the model that writes, summarises or answers.',
        ],
        tone: 'neutral',
      },
      {
        label: 'RAG',
        desc: 'The word for fetching sources before answering',
        resultTitle: 'RAG = Retrieval-Augmented Generation',
        lines: [
          'A retriever finds source passages first. The model answers from those passages.',
          'Use this word when the answer must be grounded in your own documents.',
        ],
        tone: 'good',
      },
      {
        label: 'Agent',
        desc: 'The word for plan, act, check, repeat',
        resultTitle: 'Agent = a loop with tools',
        lines: [
          'An agent decides the next step, calls a tool, reads the result and continues.',
          'Use this word when the task needs several actions, not one answer.',
        ],
        tone: 'neutral',
      },
      {
        label: 'Eval',
        desc: 'The word for a repeatable quality test',
        resultTitle: 'Eval = a test set for model quality',
        lines: [
          'An eval runs fixed inputs and checks the output against expected rules.',
          'Use this word before and after every prompt or model change.',
        ],
        tone: 'good',
      },
    ],
  },
  playground: {
    title: 'Build a mini AI glossary lookup',
    brief:
      'Write expandTerm(term) that returns the exact explanation for four AI words: "llm", "rag", "token" and "agent". Ignore extra spaces and letter case. For any other word, return "Term not in the mini glossary". Use these exact strings: llm = "Large Language Model: a model trained to read and generate text."; rag = "Retrieval-Augmented Generation: fetch source text first, then answer."; token = "A small piece of text that a model reads as one unit."; agent = "An AI system that plans steps and calls tools to finish a task."',
    entry: 'expandTerm',
    starter: `function expandTerm(term) {
  // 1. Clean the input with trim() and toLowerCase().
  // 2. Store the four exact explanations in an object.
  // 3. Return the matching explanation, or the fallback string.
  return 'Not implemented';
}`,
    solution: `function expandTerm(term) {
  const glossary = {
    llm: 'Large Language Model: a model trained to read and generate text.',
    rag: 'Retrieval-Augmented Generation: fetch source text first, then answer.',
    token: 'A small piece of text that a model reads as one unit.',
    agent: 'An AI system that plans steps and calls tools to finish a task.',
  };
  return glossary[term.trim().toLowerCase()] ?? 'Term not in the mini glossary';
}`,
    tests: [
      {
        args: ['LLM'],
        expected: 'Large Language Model: a model trained to read and generate text.',
        label: 'LLM returns the full name and plain meaning',
      },
      {
        args: [' rag '],
        expected: 'Retrieval-Augmented Generation: fetch source text first, then answer.',
        label: 'Spaces and letter case do not change the lookup',
      },
      {
        args: ['Token'],
        expected: 'A small piece of text that a model reads as one unit.',
        label: 'Token returns the short definition',
      },
      {
        args: ['Agent'],
        expected: 'An AI system that plans steps and calls tools to finish a task.',
        label: 'Agent explains the plan-and-tool loop',
      },
      {
        args: ['quantum'],
        expected: 'Term not in the mini glossary',
        label: 'An unknown word gets a clear fallback',
      },
    ],
    hint: 'Use term.trim().toLowerCase() as the object key. The ?? operator returns the fallback when the key is missing.',
  },
  quiz: [
    {
      question: 'What does RAG do before the model answers?',
      options: [
        'It makes the model larger',
        'It fetches relevant source text and gives it to the model',
        'It removes the need for a prompt',
        'It lowers the temperature',
      ],
      answer: 1,
      explanation:
        'RAG means Retrieval-Augmented Generation. A retriever finds relevant source passages first, then the model uses those passages to answer.',
    },
    {
      question: 'A model gives a confident answer that is not supported by the source. What is this called?',
      options: ['Streaming', 'Fine-tuning', 'Hallucination', 'Tokenisation'],
      answer: 2,
      explanation:
        'A hallucination is a confident answer that is wrong or not supported by the source. Grounding with RAG and adding evals reduce this risk.',
    },
  ],
};
