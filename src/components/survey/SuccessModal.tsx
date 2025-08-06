import { Paper, Typography } from '@mui/material';
import React from 'react';

export const SuccessModal = () => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        textAlign: 'center',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Typography
        variant='h5'
        gutterBottom
        color='success.main'
      >
        Thank you!
      </Typography>
      <Typography
        variant='body1'
        color='text.secondary'
      >
        Your survey has been submitted successfully.
      </Typography>
      <Typography
        variant='h6'
        sx={{ mt: 2, color: '#FF9500' }}
      >
        You earned +25 coins! 🪙
      </Typography>
    </Paper>
  );
};
