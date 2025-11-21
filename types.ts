export interface QuizOption {
  text: string;
  value: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: [QuizOption, QuizOption, QuizOption];
  // Optional context to display biographical/authority info relevant to the question
  context?: {
    title: string;
    description: string;
  };
}