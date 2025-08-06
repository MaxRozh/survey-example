import { Alert, Box } from '@mui/material';
import React, { FC } from 'react';

interface ErrorProps {
  message: string;
}

export const Error: FC<ErrorProps> = ({ message }) => {
  return (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      minHeight='400px'
    >
      <Alert severity='error'>Error loading survey: {message}</Alert>
    </Box>
  );
};
