export type GlossaryTerm = {
  id: string;
  term: string;
  definition: string;
  sourceTitle: string;
  sourceUrl: string;
  related?: { label: string; href: string }[];
};

const report = 'International AI Safety Report 2026';
const reportUrl =
  'https://internationalaisafetyreport.org/sites/default/files/2026-02/international-ai-safety-report-2026.pdf';
const oecd = 'OECD AI Principles';
const oecdUrl = 'https://oecd.ai/en/ai-principles';
const nist = 'NIST AI 600-1, Generative Artificial Intelligence Profile';
const nistUrl = 'https://doi.org/10.6028/NIST.AI.600-1';

export const glossary: GlossaryTerm[] = [
  {
    id: 'alignment',
    term: 'Alignment',
    definition:
      'The International AI Safety Report 2026 defines alignment as the propensity of an AI model or system to use its capabilities in line with human intentions, values, or norms. Depending on the context, that can mean the intentions of developers, users, a community, or society.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'Safety Debates', href: '/pillars/safety-debates/' }],
  },
  {
    id: 'artificial-general-intelligence',
    term: 'Artificial general intelligence',
    definition:
      'The same report defines artificial general intelligence as a hypothetical AI model or system that equals or surpasses human performance on all or almost all cognitive tasks. It is a definition of a possibility, not a claim that such a system exists today.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'Safety Debates', href: '/pillars/safety-debates/' }],
  },
  {
    id: 'artificial-intelligence',
    term: 'Artificial intelligence',
    definition:
      'The OECD, whose definition many governments use, says an AI system is a machine-based system that, for explicit or implicit objectives, infers from the input it receives how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments. Systems differ in autonomy and in how much they adapt after deployment.',
    sourceTitle: oecd,
    sourceUrl: oecdUrl,
    related: [
      { label: 'Super Intelligence (SI)', href: '/glossary/#super-intelligence' },
      { label: 'What is Super Intelligence (AI)?', href: '/articles/what-is-ai/' },
      { label: 'Super Intelligence (AI)', href: '/pillars/ai-basics/' },
    ],
  },
  {
    id: 'automation-bias',
    term: 'Automation bias',
    definition:
      'The International AI Safety Report 2026 defines automation bias as the tendency to rely on automated systems, including AI systems, without enough scrutiny of their outputs.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [
      { label: 'How to use a Super Intelligence (AI) assistant safely', href: '/articles/how-to-use-an-ai-assistant/' },
      {
        label: 'Super Intelligence (AI) holiday shopping scams: check the store before you pay',
        href: '/articles/ai-holiday-shopping-scams/',
      },
      {
        label: 'Super Intelligence (AI) investment scams: fake trading bots, celebrity ads, and relationship fraud',
        href: '/articles/ai-investment-scams/',
      },
    ],
  },
  {
    id: 'confabulation',
    term: 'Confabulation',
    definition:
      'NIST’s Generative AI Profile defines confabulation as the production of confidently stated but erroneous or false content. People also call this hallucination or fabrication. NIST notes that those everyday words can make a machine sound human, which is its own risk.',
    sourceTitle: nist,
    sourceUrl: nistUrl,
    related: [
      { label: 'What is Super Intelligence (AI)?', href: '/articles/what-is-ai/' },
      {
        label: 'Why Super Intelligence (AI) chatbots make things up',
        href: '/articles/why-ai-makes-things-up/',
      },
    ],
  },
  {
    id: 'deepfake',
    term: 'Deepfake',
    definition:
      'The International AI Safety Report 2026 defines a deepfake as AI-generated audio or visual content that depicts people saying or doing things they did not say or do, or events that did not occur.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [
      { label: 'Super Intelligence (AI) scams: voice clones and deepfakes', href: '/articles/ai-scams-voice-clones-and-deepfakes/' },
      {
        label: 'Super Intelligence (AI) investment scams: fake trading bots, celebrity ads, and relationship fraud',
        href: '/articles/ai-investment-scams/',
      },
    ],
  },
  {
    id: 'general-purpose-ai',
    term: 'General-purpose AI',
    definition:
      'The International AI Safety Report 2026 uses “general-purpose AI” for models or systems that can perform a variety of tasks, rather than being built for one specific function. A chess-only program is the contrast: the report calls that narrow AI.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'Super Intelligence (AI)', href: '/pillars/ai-basics/' }],
  },
  {
    id: 'generative-ai',
    term: 'Generative AI',
    definition:
      'The International AI Safety Report 2026 defines generative AI as AI that can create new content, such as text, images, or audio, by learning patterns from existing data and producing outputs that reflect those patterns.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'What is Super Intelligence (AI)?', href: '/articles/what-is-ai/' }],
  },
  {
    id: 'hallucination',
    term: 'Hallucination',
    definition:
      'The International AI Safety Report 2026 defines a hallucination as inaccurate or misleading information generated by an AI model or system and presented as factual.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [
      { label: 'Confabulation', href: '/glossary/#confabulation' },
      {
        label: 'Why Super Intelligence (AI) chatbots make things up',
        href: '/articles/why-ai-makes-things-up/',
      },
    ],
  },
  {
    id: 'large-language-model',
    term: 'Large language model',
    definition:
      'The International AI Safety Report 2026 defines a large language model as an AI model trained on large amounts of text data to perform language-related tasks, such as generating, translating, or summarising text.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'Using Assistants', href: '/pillars/using-assistants/' }],
  },
  {
    id: 'loss-of-control',
    term: 'Loss of control',
    definition:
      'The International AI Safety Report 2026 defines a loss-of-control scenario as one in which one or more general-purpose AI systems come to operate outside of anyone’s control, with no clear path to regaining control. The report says current systems lack the capabilities to pose that risk, and that experts disagree about how likely it is later.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'Safety Debates', href: '/pillars/safety-debates/' }],
  },
  {
    id: 'machine-learning',
    term: 'Machine learning',
    definition:
      'The International AI Safety Report 2026 defines machine learning as a subset of AI focused on developing algorithms and models that learn from data without being explicitly programmed for each case.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'Super Intelligence (AI)', href: '/pillars/ai-basics/' }],
  },
  {
    id: 'model',
    term: 'Model',
    definition:
      'In the same report, a model is a computer program that processes inputs to perform tasks such as prediction, classification, or generation. Most models today learn from data rather than being written as a list of hand-made rules. A system is the model plus the other pieces around it, such as a chat window.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'What is Super Intelligence (AI)?', href: '/articles/what-is-ai/' }],
  },
  {
    id: 'narrow-ai',
    term: 'Narrow AI',
    definition:
      'The International AI Safety Report 2026 defines narrow AI as a model or system designed to perform only one specific task, or a few very similar tasks, such as ranking web search results or playing chess.',
    sourceTitle: report,
    sourceUrl: reportUrl,
  },
  {
    id: 'neural-network',
    term: 'Neural network',
    definition:
      'The report defines a neural network as a type of AI model made of interconnected nodes, loosely inspired by biological neurons, organised in layers. It learns patterns from data by adjusting the connections between nodes. The report says current general-purpose AI systems are based on neural networks.',
    sourceTitle: report,
    sourceUrl: reportUrl,
  },
  {
    id: 'prompt',
    term: 'Prompt',
    definition:
      'The International AI Safety Report 2026 defines a prompt as an input to an AI system, such as text or an image, that the system processes to generate an output.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [{ label: 'How to use a Super Intelligence (AI) assistant safely', href: '/articles/how-to-use-an-ai-assistant/' }],
  },
  {
    id: 'super-intelligence',
    term: 'Super Intelligence (SI)',
    definition:
      'Executive Order 14434, “Inaugurating the Era of Super Intelligence,” was signed on 29 September 2026 and published in the Federal Register on 2 October 2026 at 91 FR 63129. It directs executive departments and agencies, to the maximum extent permitted by law, to use “Super Intelligence” and “SI” in place of “Artificial Intelligence” and “AI” in official correspondence, public communications, websites, reports, policy documents, and other non-statutory documents. For purposes of the order, those terms mean the technologies and systems encompassed by “artificial intelligence” as defined in 15 U.S.C. § 9401(3). That definition governs the order unless a later presidential action or an Act of Congress supersedes it. Section 2 gives the instruction to those agencies. A different research use of a similar word is explained on the Safety Debates page.',
    sourceTitle: 'Executive Order 14434 of September 29, 2026: Inaugurating the Era of Super Intelligence',
    sourceUrl:
      'https://www.federalregister.gov/documents/2026/10/02/2026-20321/inaugurating-the-era-of-super-intelligence',
    related: [
      { label: 'What is Super Intelligence (AI)?', href: '/articles/what-is-ai/' },
      { label: 'Safety Debates', href: '/pillars/safety-debates/' },
      { label: 'Artificial intelligence', href: '/glossary/#artificial-intelligence' },
      {
        label: 'What you should never tell an SI (AI) chatbot',
        href: '/articles/what-not-to-tell-ai-chatbots/',
      },
    ],
  },
  {
    id: 'training',
    term: 'Training',
    definition:
      'The report defines training as the multi-stage process, including pre-training and post-training, by which a model learns from data. During training, the model’s weights are adjusted based on examples so it can recognise patterns and perform tasks.',
    sourceTitle: report,
    sourceUrl: reportUrl,
    related: [
      { label: 'Privacy & Data', href: '/pillars/privacy-and-data/' },
      {
        label: 'What you should never tell an SI (AI) chatbot',
        href: '/articles/what-not-to-tell-ai-chatbots/',
      },
    ],
  },
];
