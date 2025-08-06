import { Box, Checkbox, FormControlLabel, Radio, Stack, Typography } from '@mui/material';
import { SurveyQuestion, SurveyQuestionOption } from '../../graphql';
import React, { FC } from 'react';

interface ListProps {
  currentQuestion: SurveyQuestion;
  currentAnswer: string[];
  handleAnswerChange: (value: string, checked: boolean) => void;
}

interface OptionItemProps {
  option: SurveyQuestionOption;
  isSelected: boolean;
  isMultiple: boolean;
  onAnswerChange: (value: string, checked: boolean) => void;
  isLastItem: boolean;
}

const OptionItem: React.FC<OptionItemProps> = ({ option, isSelected, isMultiple, onAnswerChange, isLastItem }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onAnswerChange(option.value, e.target.checked);
  };

  return (
    <Box key={option.id}>
      <FormControlLabel
        control={
          isMultiple ? (
            <Checkbox
              checked={isSelected}
              onChange={handleChange}
              sx={{
                '&.Mui-checked': {
                  color: '#1976d2',
                },
              }}
            />
          ) : (
            <Radio
              checked={isSelected}
              onChange={handleChange}
              sx={{
                '&.Mui-checked': {
                  color: '#1976d2',
                },
              }}
            />
          )
        }
        label={
          <Typography
            variant='body1'
            sx={{ py: 1 }}
          >
            {option.label}
          </Typography>
        }
        sx={{
          width: '100%',
          mx: 0,
          py: 1,
          borderBottom: !isLastItem ? '1px solid #e0e0e0' : 'none',
          '& .MuiFormControlLabel-label': {
            flex: 1,
          },
        }}
      />
    </Box>
  );
};

export const List: FC<ListProps> = ({ currentQuestion, currentAnswer, handleAnswerChange }) => {
  return (
    <Box sx={{ flex: 1, px: 3, pb: 2 }}>
      <Typography
        variant='h6'
        gutterBottom
        sx={{ mb: 3, fontWeight: 500 }}
      >
        {currentQuestion.question}
      </Typography>
      <Stack spacing={0}>
        {currentQuestion.options.map((option: SurveyQuestionOption, index) => (
          <OptionItem
            key={option.id}
            option={option}
            isSelected={currentAnswer.includes(option.value)}
            isMultiple={currentQuestion.allowMultiple || false}
            onAnswerChange={handleAnswerChange}
            isLastItem={index === currentQuestion.options.length - 1}
          />
        ))}
      </Stack>
    </Box>
  );
};
