export interface StrengthItem {
  id: string;
  title: string;
  category: 'analytical' | 'execution' | 'collaboration';
  categoryLabel: string;
  description: string;
}

export interface SafePingModule {
  id: 'sos' | 'contacts' | 'location' | 'countdown' | 'missed-call';
  title: string;
  shortLabel: string;
  summary: string;
  implementation: string;
  userOutcome: string;
}

export interface VoiceCommandPreset {
  id: string;
  command: string;
  intent: string;
  actionItems: string[];
  spokenReply: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  summary: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'Kedar Gulab Ade',
  headlineRole: 'AI/ML Enthusiast · Aspiring Project Manager',
  heroHeadline: 'Turning practical ideas into structured software.',
  heroLead:
    'Second-year B.Tech Computer Science Engineering student interested in technology, creative problem solving, and building solutions across voice AI workflows, Android apps, and project execution.',
  location: 'Solapur, Maharashtra, India',
  shortLocation: 'Solapur, Maharashtra',
  email: 'kedarade59@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/kedar-ade-690526449',
  linkedinHandle: 'linkedin.com/in/kedar-ade-690526449',
  githubUrl: 'https://github.com/kedarade59',
  githubHandle: 'github.com/kedarade59',
  featuredPortraitPath: '/assets/aistudio/my_image_b76b6f64.png',
  formalPortraitPath: '/assets/kedar-portrait.jpg',
  pdfPath: '/assets/aistudio/Kedar_Gulab_Ade_Portfolio_8b0841b4.pdf',
  profileNarrative:
    'I am a second-year B.Tech Computer Science Engineering student at AG Patil Institute of Technology. I enjoy understanding problems, exploring creative approaches and learning by building. I am interested in the intersection of software development, AI/ML and project management.',
  careerDirection:
    'I am building a hybrid foundation across technology and project execution. I am interested in opportunities where I can contribute to software and AI/ML-related learning while developing skills in planning, coordination and delivery.',
};

export const HERO_SUMMARY_STRIP = [
  {
    label: 'Degree',
    value: 'B.Tech Computer Science',
    subtext: 'AG Patil Institute of Technology',
  },
  {
    label: 'Academic Timeline',
    value: '2025 – 2029',
    subtext: 'Currently Second Year',
  },
  {
    label: 'Active Projects',
    value: 'Voice AI Bot & SafePing',
    subtext: 'In Progress & Android Build',
  },
  {
    label: 'Career Focus',
    value: 'AI/ML & Project Execution',
    subtext: 'Solapur, Maharashtra',
  },
];

export const VOICE_AI_PROJECT = {
  title: 'Voice-First AI Work Assistant',
  status: 'In Progress',
  category: 'AI Bot · Voice Command & Spoken Reply',
  summary:
    'An AI assistant currently in development designed to manage your overall daily work through a single voice command and reply back naturally in voice—eliminating repetitive manual task switching.',
  highlights: [
    {
      label: 'Voice-In Control',
      detail: 'Captures natural spoken instructions to organize tasks, priorities, and reminders.',
    },
    {
      label: 'Voice-Out Feedback',
      detail: 'Responds directly with clear spoken summaries so workflows stay hands-free.',
    },
    {
      label: 'Overall Work Management',
      detail: 'Unifies scheduling, action-item breakdown, and progress updates in one flow.',
    },
    {
      label: 'Current Build Stage',
      detail: 'In progress — designing command parsing, workflow coordination, and voice reply loops.',
    },
  ],
  presets: [
    {
      id: 'daily-brief',
      command: 'Organize my work for today and tell me what comes first.',
      intent: 'Daily Priority & Task Triage',
      actionItems: [
        'Prioritized 3 core tasks for morning focus',
        'Grouped pending follow-ups into one afternoon block',
        'Queued reminder for evening progress check',
      ],
      spokenReply:
        'Your morning focus is locked on your top three tasks, with follow-ups scheduled for this afternoon. You are all set to start with task one.',
    },
    {
      id: 'sprint-plan',
      command: 'Add SafePing location testing to my active tasks and schedule a review.',
      intent: 'Task Capture & Scheduling',
      actionItems: [
        'Added "SafePing location testing" to active work queue',
        'Scheduled review block and flagged test dependencies',
        'Updated overall project checklist status',
      ],
      spokenReply:
        'Done. I added SafePing location testing to your active work queue and scheduled a review check so nothing slips.',
    },
    {
      id: 'status-summary',
      command: 'Give me a quick voice update on my pending work.',
      intent: 'Hands-Free Progress Summary',
      actionItems: [
        '2 engineering tasks ready for verification',
        '1 project planning outline awaiting final notes',
        'No overdue blockers detected in today’s queue',
      ],
      spokenReply:
        'You have two engineering tasks ready for verification and one planning outline awaiting final notes. Everything else is on track.',
    },
  ] satisfies VoiceCommandPreset[],
};

export const CORE_STRENGTHS: StrengthItem[] = [
  {
    id: 'problem-solving',
    title: 'Problem solving',
    category: 'analytical',
    categoryLabel: 'Analysis & Thinking',
    description: 'Breaking down unclear challenges into concrete, workable software behaviors.',
  },
  {
    id: 'creative-thinking',
    title: 'Creative thinking',
    category: 'analytical',
    categoryLabel: 'Analysis & Thinking',
    description: 'Exploring fresh ways to simplify user flows and solve everyday friction.',
  },
  {
    id: 'analytical-thinking',
    title: 'Analytical thinking',
    category: 'analytical',
    categoryLabel: 'Analysis & Thinking',
    description: 'Evaluating trade-offs systematically before committing to an implementation path.',
  },
  {
    id: 'communication',
    title: 'Communication',
    category: 'collaboration',
    categoryLabel: 'Collaboration & Ownership',
    description: 'Translating technical decisions and feature goals clearly across collaborators.',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    category: 'collaboration',
    categoryLabel: 'Collaboration & Ownership',
    description: 'Adjusting quickly when testing uncovers edge cases or shifting requirements.',
  },
  {
    id: 'initiative-ownership',
    title: 'Initiative & ownership',
    category: 'collaboration',
    categoryLabel: 'Collaboration & Ownership',
    description: 'Taking responsibility from initial idea scoping through debugging and refinement.',
  },
  {
    id: 'feature-planning',
    title: 'Feature planning',
    category: 'execution',
    categoryLabel: 'Planning & Delivery',
    description: 'Structuring product ideas into prioritized, testable modules before writing code.',
  },
  {
    id: 'task-organization',
    title: 'Task organization',
    category: 'execution',
    categoryLabel: 'Planning & Delivery',
    description: 'Sequencing implementation tasks and milestones to maintain steady delivery.',
  },
  {
    id: 'iterative-improvement',
    title: 'Iterative improvement',
    category: 'execution',
    categoryLabel: 'Planning & Delivery',
    description: 'Testing real app behavior, troubleshooting issues, and polishing usability.',
  },
];

export const TECHNICAL_SKILLS = {
  handsOn: [
    {
      name: 'Java',
      context: 'Core application logic, activity lifecycle handling, and state control in Android.',
    },
    {
      name: 'Android application development',
      context: 'Building user-facing mobile workflows focused on reliability and emergency usability.',
    },
    {
      name: 'Android Studio',
      context: 'Project configuration, layout editing, emulator verification, and log inspection.',
    },
    {
      name: 'Debugging and troubleshooting',
      context: 'Isolating runtime issues, validating edge cases, and stabilizing feature behavior.',
    },
    {
      name: 'UI/UX fundamentals',
      context: 'Designing clear, low-friction screens suited for high-stress personal safety scenarios.',
    },
  ],
  developingInterests: [
    {
      name: 'Artificial Intelligence',
      context: 'Building voice-driven assistant workflows and exploring how AI streamlines daily work.',
    },
    {
      name: 'Machine Learning',
      context: 'Studying data-driven modeling as a developing area alongside core CS coursework.',
    },
    {
      name: 'Project Management',
      context: 'Developing structured skills in feature scoping, coordination, and end-to-end delivery.',
    },
  ],
};

export const SAFEPING_PROJECT = {
  title: 'SafePing',
  subtitle: 'Android personal safety application',
  technology: ['Java', 'Android Studio'],
  summary:
    'A safety-focused Android app designed to help users reach trusted contacts in emergency situations. The project includes emergency SOS functionality, emergency contact management, location-related sharing, a safety countdown mechanism and missed-call detection.',
  projectWork:
    'Project work involved planning features, implementing app functionality, improving the interface, testing behavior and troubleshooting issues.',
  futureEnhancement:
    'Live location sharing was discussed as a potential future enhancement.',
  modules: [
    {
      id: 'sos',
      title: 'Emergency SOS Functionality',
      shortLabel: 'Emergency SOS',
      summary: 'Rapid emergency alert trigger built to notify trusted contacts when a user needs immediate help.',
      implementation: 'Structured around clear single-tap access and priority contact dispatch in Java.',
      userOutcome: 'Minimizes interaction steps during urgent personal safety situations.',
    },
    {
      id: 'contacts',
      title: 'Emergency Contact Management',
      shortLabel: 'Trusted Contacts',
      summary: 'Dedicated management flow allowing users to add, verify, and maintain trusted recipients.',
      implementation: 'Built structured contact storage and selection logic within Android Studio.',
      userOutcome: 'Ensures SOS alerts and check-ins reach the right people without manual lookup.',
    },
    {
      id: 'location',
      title: 'Location-Related Sharing',
      shortLabel: 'Location Sharing',
      summary: 'Integrates location context into emergency outreach so contacts know where help is needed.',
      implementation: 'Designed around Android location data handling with live tracking identified for future expansion.',
      userOutcome: 'Gives trusted contacts actionable context alongside the alert trigger.',
    },
    {
      id: 'countdown',
      title: 'Safety Countdown Mechanism',
      shortLabel: 'Safety Countdown',
      summary: 'Timed safety buffer allowing users to cancel an accidental trigger or auto-dispatch if unconfirmed.',
      implementation: 'Implemented countdown state control, cancellation handling, and visual feedback.',
      userOutcome: 'Balances fast emergency dispatch with protection against accidental taps.',
    },
    {
      id: 'missed-call',
      title: 'Missed-Call Detection',
      shortLabel: 'Missed-Call Detection',
      summary: 'Monitors missed-call signals as an additional trigger context for user safety awareness.',
      implementation: 'Handled Android event listening, testing, and troubleshooting for reliable detection.',
      userOutcome: 'Adds a passive safety check when a user cannot actively open the screen.',
    },
  ] satisfies SafePingModule[],
};

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand the problem',
    summary: 'Start by understanding the core problem and the people directly affected by it.',
  },
  {
    number: '02',
    title: 'Break into features',
    summary: 'Translate the idea into clear, manageable features and practical user flows.',
  },
  {
    number: '03',
    title: 'Build & troubleshoot',
    summary: 'Work through implementation challenges systematically, debugging issues as they arise.',
  },
  {
    number: '04',
    title: 'Test & improve',
    summary: 'Test real behavior end-to-end and look for ways to refine the overall experience.',
  },
];

export const EDUCATION_INFO = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science Engineering',
  institution: 'AG Patil Institute of Technology',
  location: 'Solapur, Maharashtra, India',
  timeline: '2025 – 2029',
  timelineNote: 'Expected graduation',
  status: 'Second year',
  statusLabel: 'Current status',
};
