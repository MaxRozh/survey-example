import { MockedResponse } from '@apollo/client/testing';
import { GET_SURVEY_QUESTIONS, SUBMIT_SURVEY } from './queries';

export const mockSurveyQuestions = [
  {
    id: '1',
    question: 'How often do you visit COCO a month?',
    options: [
      {
        id: '1',
        label: 'New customer',
        value: 'new_customer',
      },
      {
        id: '2',
        label: '1 time',
        value: '1_time',
      },
      {
        id: '3',
        label: '2 times',
        value: '2_times',
      },
      {
        id: '4',
        label: '3 times',
        value: '3_times',
      },
      {
        id: '5',
        label: 'More than 4 times',
        value: 'more_than_4_times',
      },
    ],
    allowMultiple: false,
  },
  {
    id: '2',
    question: 'What is your favorite menu item?',
    options: [
        { id: '1', label: 'Burgers', value: 'burgers' },
        { id: '2', label: 'Pizza', value: 'pizza' },
        { id: '3', label: 'Salads', value: 'salads' },
        { id: '4', label: 'Desserts', value: 'desserts' },
        { id: '5', label: 'Beverages', value: 'beverages' },
    ],
    allowMultiple: true,
  },
  {
    id: '3',
    question: 'How would you rate our service?',
    options: [
        { id: '1', label: 'Excellent', value: 'excellent' },
        { id: '2', label: 'Good', value: 'good' },
        { id: '3', label: 'Average', value: 'average' },
        { id: '4', label: 'Poor', value: 'poor' },
    ],
    allowMultiple: false,
  },
  {
    id: '4',
    question: 'Which locations have you visited?',
    options: [
        { id: '1', label: 'Downtown', value: 'downtown' },
        { id: '2', label: 'Mall', value: 'mall' },
        { id: '3', label: 'Airport', value: 'airport' },
        { id: '4', label: 'Suburb', value: 'suburb' },
    ],
    allowMultiple: true,
  },
];

export const mocks: MockedResponse[] = [
  {
    request: {
      query: GET_SURVEY_QUESTIONS,
    },
    result: {
      data: {
        surveyQuestions: mockSurveyQuestions,
      },
    },
  },
  {
    request: {
      query: SUBMIT_SURVEY,
    },
    result: {
      data: {
        submitSurvey: {
          success: true,
          message: 'Survey submitted successfully!',
        },
      },
    },
    newData: () => ({
      data: {
        submitSurvey: {
          success: true,
          message: 'Survey submitted successfully!',
        },
      },
    }),
  },
];
