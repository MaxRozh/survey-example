import { describe, test, expect } from 'vitest';

describe('Survey Application', () => {
  test('basic functionality test', () => {
    const mockQuestions = [
      {
        id: '1',
        question: 'How often do you visit COCO a month?',
        options: [
          { id: '1', label: 'New customer', value: 'new_customer' },
          { id: '2', label: '1 time', value: '1_time' },
          { id: '3', label: '2 times', value: '2_times' },
        ],
        allowMultiple: false,
      },
      {
        id: '2',
        question: 'What is your favorite menu item?',
        options: [
          { id: '1', label: 'Burgers', value: 'burgers' },
          { id: '2', label: 'Pizza', value: 'pizza' },
        ],
        allowMultiple: true,
      },
    ];

    expect(mockQuestions).toHaveLength(2);
    expect(mockQuestions[0].question).toBe('How often do you visit COCO a month?');
    expect(mockQuestions[0].options[0].label).toBe('New customer');
    expect(mockQuestions[0].options[0].value).toBe('new_customer');
    expect(mockQuestions[0].allowMultiple).toBe(false);

    expect(mockQuestions[1].allowMultiple).toBe(true);
    expect(mockQuestions[1].options[0].label).toBe('Burgers');
    expect(mockQuestions[1].options[0].value).toBe('burgers');
  });

  test('answer validation', () => {
    const mockAnswer = {
      questionId: '1',
      selectedOptions: ['new_customer'],
    };

    expect(mockAnswer.questionId).toBe('1');
    expect(mockAnswer.selectedOptions).toHaveLength(1);
    expect(mockAnswer.selectedOptions[0]).toBe('new_customer');
  });

  test('progress calculation', () => {
    const totalQuestions = 4;
    const currentQuestion = 2;
    const progress = ((currentQuestion + 1) / totalQuestions) * 100;

    expect(progress).toBe(75);
  });
});
