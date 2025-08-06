import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { Box, Typography, Paper } from '@mui/material';
import { GET_SURVEY_QUESTIONS, SUBMIT_SURVEY } from '../../graphql';
import { Error } from '../error';
import { Loader } from '../loader';
import { SuccessModal } from './SuccessModal';
import { Header } from './Header';
import { Footer } from './Footer';
import { List } from './List';
import { SurveyQuestion, Answer } from '../../graphql';

interface SurveyProps {
  onClose: () => void;
}

export const Survey: React.FC<SurveyProps> = ({ onClose }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { data, loading, error } = useQuery(GET_SURVEY_QUESTIONS);
  const [submitSurvey, { loading: submitting }] = useMutation(SUBMIT_SURVEY);

  const questions: SurveyQuestion[] = data?.surveyQuestions || [];
  const currentQuestion = questions[currentQuestionIndex];
  const isNextDisabled = currentAnswer.length === 0;
  const isBackDisabled = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const progress = useMemo(
    () => (questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0),
    [questions.length, currentQuestionIndex]
  );

  const handleAnswerChange = useCallback(
    (optionValue: string, checked: boolean) => {
      if (!currentQuestion) return;

      if (currentQuestion.allowMultiple) {
        if (checked) {
          setCurrentAnswer(prev => [...prev, optionValue]);
        } else {
          setCurrentAnswer(prev => prev.filter(o => o !== optionValue));
        }
      } else {
        setCurrentAnswer(checked ? [optionValue] : []);
      }
    },
    [currentQuestion]
  );

  const saveCurrentAnswer = useCallback(() => {
    if (!currentQuestion || currentAnswer.length === 0) return;

    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== currentQuestion.id);
      return [...filtered, { questionId: currentQuestion.id, selectedOptions: currentAnswer }];
    });
  }, [currentQuestion, currentAnswer]);

  const handleSubmit = useCallback(async () => {
    console.log('Survey Submission:', JSON.stringify(answers, null, 2));

    try {
      setIsSubmitted(true);
      await submitSurvey({
        variables: {
          answers: answers.map(item => ({
            questionId: item.questionId,
            selectedOptions: item.selectedOptions,
          })),
        },
      });
    } catch (err) {
      // console.error('Submission error:', err);
    }
  }, [answers, currentAnswer, currentQuestion, submitSurvey]);

  const handleNext = useCallback(() => {
    if (currentAnswer.length === 0) return;

    saveCurrentAnswer();

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  }, [currentAnswer.length, saveCurrentAnswer, currentQuestionIndex, questions.length, handleSubmit]);

  const handleBack = useCallback(() => {
    if (currentQuestionIndex > 0) {
      saveCurrentAnswer();
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex, saveCurrentAnswer]);

  useEffect(() => {
    const existing = answers.find(a => a.questionId === currentQuestion?.id);
    setCurrentAnswer(existing?.selectedOptions || []);
  }, [answers, currentQuestion?.id]);

  if (loading) {
    return <Loader />;
  }
  if (error) {
    return <Error message={error.message} />;
  }
  if (isSubmitted) {
    return <SuccessModal />;
  }
  if (!currentQuestion) {
    return (
      <Box
        display='flex'
        justifyContent='center'
        alignItems='center'
        minHeight='400px'
      >
        <Typography>No questions available</Typography>
      </Box>
    );
  }

  return (
    <Paper
      elevation={0}
      sx={{
        width: 320,
        mx: 'auto',
        minHeight: '600px',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#f8f9fa',
        borderRadius: 3,
        overflow: 'hidden',
      }}
    >
      <Header
        progress={progress}
        onClose={onClose}
      />
      <List
        currentQuestion={currentQuestion}
        currentAnswer={currentAnswer}
        handleAnswerChange={handleAnswerChange}
      />
      <Footer
        isBackDisabled={isBackDisabled}
        isNextDisabled={isNextDisabled}
        isLastQuestion={isLastQuestion}
        submitting={submitting}
        handleBack={handleBack}
        handleNext={handleNext}
      />
    </Paper>
  );
};
