import { Box, Button } from '@mui/material';
import React, { FC } from 'react';

interface FooterProps {
  isBackDisabled: boolean;
  isNextDisabled: boolean;
  handleBack: () => void;
  handleNext: () => void;
  isLastQuestion: boolean;
  submitting: boolean;
}

export const Footer: FC<FooterProps> = ({
  isBackDisabled,
  isNextDisabled,
  handleBack,
  handleNext,
  isLastQuestion,
  submitting,
}) => {
  return (
    <Box sx={{ p: 3, pt: 2 }}>
      <Box
        display='flex'
        justifyContent='space-between'
        alignItems='center'
      >
        <Button
          variant='text'
          onClick={handleBack}
          disabled={isBackDisabled}
          sx={{
            color: isBackDisabled ? 'text.disabled' : 'text.secondary',
            textTransform: 'uppercase',
            fontWeight: 'medium',
          }}
        >
          BACK
        </Button>
        <Button
          variant='contained'
          onClick={handleNext}
          disabled={isNextDisabled || submitting}
          sx={{
            bgcolor: '#1976d2',
            color: 'white',
            textTransform: 'uppercase',
            fontWeight: 'medium',
            px: 4,
            py: 1.5,
            borderRadius: 2,
            '&:hover': {
              bgcolor: '#1565c0',
            },
            '&.Mui-disabled': {
              bgcolor: '#e0e0e0',
              color: '#9e9e9e',
            },
          }}
        >
          {isLastQuestion ? (submitting ? 'SUBMITTING...' : 'SUBMIT') : 'NEXT'}
        </Button>
      </Box>
    </Box>
  );
};
