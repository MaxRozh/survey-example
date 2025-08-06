export interface SurveyQuestionOption {
  id: string;
  label: string;
  value: string;
}

export interface SurveyQuestion {
  id: string;
  question: string;
  options: SurveyQuestionOption[];
  allowMultiple?: boolean;
}

export interface Answer {
  questionId: string;
  selectedOptions: string[];
}

export interface AnswerInput {
  questionId: string;
  selectedOptions: string[];
}

export interface SubmitSurveyResponse {
  success: boolean;
  message: string;
}
