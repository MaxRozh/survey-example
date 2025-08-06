import { gql } from '@apollo/client';

export const GET_SURVEY_QUESTIONS = gql`
  query GetSurveyQuestions {
    surveyQuestions {
      id
      question
      options
      allowMultiple
    }
  }
`;

export const SUBMIT_SURVEY = gql`
  mutation SubmitSurvey($answers: [AnswerInput!]!) {
    submitSurvey(answers: $answers) {
      success
      message
    }
  }
`;
