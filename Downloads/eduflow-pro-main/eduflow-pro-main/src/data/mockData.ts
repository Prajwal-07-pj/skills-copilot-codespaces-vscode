export interface Question {
  id: string;
  text: string;
  difficulty: 'easy' | 'medium' | 'hard';
  marks: number;
  topic: string;
  type: 'short' | 'long' | 'mcq';
}

export interface ExtractedData {
  chapters: string[];
  topics: number;
  difficultyBalance: 'Good' | 'Moderate' | 'Needs Review';
  wordCount: number;
}

export interface ExamTemplate {
  id: string;
  name: string;
  examType: 'Board' | 'Entrance';
  board: 'CBSE' | 'State' | 'JEE' | 'NEET';
  duration: string;
  maxMarks: number;
  recommendedLanguage: string;
  instructions: string[];
  sections: {
    title: string;
    questions: number;
    marksEach: number;
    type: 'mcq' | 'short' | 'long';
    weightage: string;
  }[];
}

export const mockQuestions: Question[] = [
  {
    id: '1',
    text: 'Define the concept of photosynthesis and list its main components.',
    difficulty: 'easy',
    marks: 2,
    topic: 'Unit 1: Plant Biology',
    type: 'short'
  },
  {
    id: '2',
    text: 'Explain the process of cellular respiration with a labeled diagram.',
    difficulty: 'medium',
    marks: 5,
    topic: 'Unit 1: Plant Biology',
    type: 'long'
  },
  {
    id: '3',
    text: 'Analyze the relationship between photosynthesis and respiration in maintaining ecological balance. Provide real-world examples.',
    difficulty: 'hard',
    marks: 10,
    topic: 'Unit 1: Plant Biology',
    type: 'long'
  },
  {
    id: '4',
    text: 'What is the role of chlorophyll in photosynthesis?',
    difficulty: 'easy',
    marks: 2,
    topic: 'Unit 2: Cell Structure',
    type: 'short'
  },
  {
    id: '5',
    text: 'Compare and contrast mitochondria and chloroplasts in terms of structure and function.',
    difficulty: 'medium',
    marks: 5,
    topic: 'Unit 2: Cell Structure',
    type: 'long'
  },
  {
    id: '6',
    text: 'Critically evaluate the chemiosmotic theory of ATP synthesis.',
    difficulty: 'hard',
    marks: 10,
    topic: 'Unit 2: Cell Structure',
    type: 'long'
  },
  {
    id: '7',
    text: 'Name the products of light-dependent reactions.',
    difficulty: 'easy',
    marks: 2,
    topic: 'Unit 3: Biochemistry',
    type: 'short'
  },
  {
    id: '8',
    text: 'Describe the Calvin cycle and its significance in carbon fixation.',
    difficulty: 'medium',
    marks: 5,
    topic: 'Unit 3: Biochemistry',
    type: 'long'
  }
];

export const mockExtractedData: ExtractedData = {
  chapters: ['Unit 1: Plant Biology', 'Unit 2: Cell Structure', 'Unit 3: Biochemistry'],
  topics: 8,
  difficultyBalance: 'Good',
  wordCount: 4520
};

export const examTemplates: ExamTemplate[] = [
  {
    id: 'board-10',
    name: 'Class 10 Board Pattern',
    examType: 'Board',
    board: 'CBSE',
    duration: '3 Hours',
    maxMarks: 80,
    recommendedLanguage: 'English / Hindi',
    instructions: [
      'Attempt all questions from Section A and any four from Section B.',
      'Use diagrams wherever necessary.',
      'Internal choice is provided in long-answer questions.',
      'Maintain neat and legible handwriting.'
    ],
    sections: [
      { title: 'Section A - MCQs', questions: 20, marksEach: 1, type: 'mcq', weightage: '25%' },
      { title: 'Section B - Short Answers', questions: 6, marksEach: 3, type: 'short', weightage: '35%' },
      { title: 'Section C - Long Answers', questions: 4, marksEach: 5, type: 'long', weightage: '40%' }
    ]
  },
  {
    id: 'board-12',
    name: 'Class 12 Board Pattern',
    examType: 'Board',
    board: 'CBSE',
    duration: '3 Hours',
    maxMarks: 70,
    recommendedLanguage: 'English / Hindi',
    instructions: [
      'Answer all parts of a question together.',
      'Show calculations and steps clearly.',
      'Graphs must be neatly labeled.',
      'Follow the prescribed word limits.'
    ],
    sections: [
      { title: 'Section A - MCQs', questions: 16, marksEach: 1, type: 'mcq', weightage: '20%' },
      { title: 'Section B - Short Answers', questions: 8, marksEach: 3, type: 'short', weightage: '35%' },
      { title: 'Section C - Long Answers', questions: 5, marksEach: 5, type: 'long', weightage: '45%' }
    ]
  },
  {
    id: 'jee-main',
    name: 'JEE Main Pattern',
    examType: 'Entrance',
    board: 'JEE',
    duration: '3 Hours',
    maxMarks: 300,
    recommendedLanguage: 'English / Hindi',
    instructions: [
      'Single-correct MCQs: +4 for correct, -1 for incorrect.',
      'Numerical value questions: +4 for correct, 0 for incorrect.',
      'No calculators allowed.',
      'Use only blue/black pen for rough work.'
    ],
    sections: [
      { title: 'Physics', questions: 30, marksEach: 4, type: 'mcq', weightage: '33%' },
      { title: 'Chemistry', questions: 30, marksEach: 4, type: 'mcq', weightage: '33%' },
      { title: 'Mathematics', questions: 30, marksEach: 4, type: 'mcq', weightage: '34%' }
    ]
  },
  {
    id: 'neet-ug',
    name: 'NEET UG Pattern',
    examType: 'Entrance',
    board: 'NEET',
    duration: '3 Hours 20 Minutes',
    maxMarks: 720,
    recommendedLanguage: 'English / Hindi',
    instructions: [
      'Section A: Attempt all questions. +4 for correct, -1 for incorrect.',
      'Section B: Attempt any 10 of 15 questions. +4 for correct, -1 for incorrect.',
      'Use only black ballpoint pen.',
      'Rough work is to be done in the margin only.'
    ],
    sections: [
      { title: 'Physics', questions: 45, marksEach: 4, type: 'mcq', weightage: '25%' },
      { title: 'Chemistry', questions: 45, marksEach: 4, type: 'mcq', weightage: '25%' },
      { title: 'Botany', questions: 45, marksEach: 4, type: 'mcq', weightage: '25%' },
      { title: 'Zoology', questions: 45, marksEach: 4, type: 'mcq', weightage: '25%' }
    ]
  }
];

export const paperLanguages = ['English', 'Hindi', 'Marathi', 'Bengali', 'Tamil'];

export const examTemplateQuestions: Record<string, Question[]> = {
  'board-10': [
    {
      id: 'b10-1',
      text: 'State the laws of reflection and illustrate with a labeled ray diagram.',
      difficulty: 'easy',
      marks: 2,
      topic: 'Physics: Light',
      type: 'short'
    },
    {
      id: 'b10-2',
      text: 'Differentiate between physical and chemical changes with two examples each.',
      difficulty: 'easy',
      marks: 3,
      topic: 'Chemistry: Basics',
      type: 'short'
    },
    {
      id: 'b10-3',
      text: 'Explain Mendel’s monohybrid cross and its phenotypic ratio.',
      difficulty: 'medium',
      marks: 5,
      topic: 'Biology: Genetics',
      type: 'long'
    },
    {
      id: 'b10-4',
      text: 'Solve: If a train travels 120 km in 2 hours, find its average speed in m/s.',
      difficulty: 'easy',
      marks: 2,
      topic: 'Math: Speed & Distance',
      type: 'short'
    },
    {
      id: 'b10-5',
      text: 'Draw and explain the structure of a human heart.',
      difficulty: 'hard',
      marks: 5,
      topic: 'Biology: Circulatory System',
      type: 'long'
    }
  ],
  'board-12': [
    {
      id: 'b12-1',
      text: 'Derive the equation of motion for a body under uniform acceleration.',
      difficulty: 'medium',
      marks: 5,
      topic: 'Physics: Kinematics',
      type: 'long'
    },
    {
      id: 'b12-2',
      text: 'Explain the mechanism of oxidative phosphorylation in mitochondria.',
      difficulty: 'hard',
      marks: 5,
      topic: 'Biology: Cellular Respiration',
      type: 'long'
    },
    {
      id: 'b12-3',
      text: 'Discuss the preparation and properties of ethers.',
      difficulty: 'medium',
      marks: 3,
      topic: 'Chemistry: Organic',
      type: 'short'
    },
    {
      id: 'b12-4',
      text: 'Evaluate ∫ (3x^2 - 2x + 4) dx and mention the constant of integration.',
      difficulty: 'easy',
      marks: 2,
      topic: 'Math: Calculus',
      type: 'short'
    },
    {
      id: 'b12-5',
      text: 'Explain the significance of the Heisenberg uncertainty principle.',
      difficulty: 'hard',
      marks: 5,
      topic: 'Physics: Modern Physics',
      type: 'long'
    }
  ],
  'jee-main': [
    {
      id: 'jee-1',
      text: 'For the reaction 2A → B, rate = k[A]^2. If initial [A] = 0.5 M and k = 0.1 L mol⁻¹ s⁻¹, find rate at t=0.',
      difficulty: 'medium',
      marks: 4,
      topic: 'Chemistry: Chemical Kinetics',
      type: 'mcq'
    },
    {
      id: 'jee-2',
      text: 'A particle executes SHM with amplitude 5 cm and period 2 s. Find maximum velocity.',
      difficulty: 'medium',
      marks: 4,
      topic: 'Physics: SHM',
      type: 'mcq'
    },
    {
      id: 'jee-3',
      text: 'If f(x) = x^3 - 3x + 1, how many real roots does f(x)=0 have?',
      difficulty: 'hard',
      marks: 4,
      topic: 'Math: Polynomials',
      type: 'mcq'
    },
    {
      id: 'jee-4',
      text: 'Compute the value of |z| if z = 3 + 4i.',
      difficulty: 'easy',
      marks: 4,
      topic: 'Math: Complex Numbers',
      type: 'mcq'
    },
    {
      id: 'jee-5',
      text: 'Which quantum number differentiates orbitals in the same subshell?',
      difficulty: 'easy',
      marks: 4,
      topic: 'Chemistry: Atomic Structure',
      type: 'mcq'
    }
  ],
  'neet-ug': [
    {
      id: 'neet-1',
      text: 'Which hormone regulates the basal metabolic rate in humans?',
      difficulty: 'easy',
      marks: 4,
      topic: 'Biology: Endocrine System',
      type: 'mcq'
    },
    {
      id: 'neet-2',
      text: 'Identify the correct sequence of blood flow through the heart starting from the vena cava.',
      difficulty: 'medium',
      marks: 4,
      topic: 'Biology: Circulation',
      type: 'mcq'
    },
    {
      id: 'neet-3',
      text: 'Which law explains the relationship between the volume and pressure of a gas at constant temperature?',
      difficulty: 'easy',
      marks: 4,
      topic: 'Chemistry: Gas Laws',
      type: 'mcq'
    },
    {
      id: 'neet-4',
      text: 'The focal length of a convex lens is 20 cm. Find its power in diopters.',
      difficulty: 'medium',
      marks: 4,
      topic: 'Physics: Optics',
      type: 'mcq'
    },
    {
      id: 'neet-5',
      text: 'Name the pigment responsible for photoreception in human eyes.',
      difficulty: 'easy',
      marks: 4,
      topic: 'Biology: Neural Control',
      type: 'mcq'
    }
  ]
};

export const samplePaperContent = {
  title: 'Biology - Mid Term Examination',
  institution: 'Sample University',
  duration: '3 Hours',
  maxMarks: 100,
  instructions: [
    'Answer all questions.',
    'Write neat and legible.',
    'Draw diagrams wherever necessary.',
    'Marks are indicated against each question.'
  ]
};

export const difficultyColors = {
  easy: {
    bg: 'bg-success/10',
    text: 'text-success',
    border: 'border-success/20'
  },
  medium: {
    bg: 'bg-accent/10',
    text: 'text-accent',
    border: 'border-accent/20'
  },
  hard: {
    bg: 'bg-destructive/10',
    text: 'text-destructive',
    border: 'border-destructive/20'
  }
};
