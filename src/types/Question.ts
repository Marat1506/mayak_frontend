export interface Question {
  id: string;
  stem: TipTapContent;
  options: AnswerOption[];
  correctAnswer: string;
  explanation?: TipTapContent;
}

export interface AnswerOption {
  id: string;
  content: TipTapContent;
}

export interface TipTapContent {
  type: 'doc';
  content: Array<{
    type: string;
    content?: Array<{
      type: string;
      text?: string;
      marks?: Array<{ type: string; attrs?: any }>;
    }>;
    attrs?: any;
  }>;
}

export interface QuestionCardState {
  selectedAnswer: string | null;
  isChecked: boolean;
  isLoading: boolean;
  error: string | null;
}