import { Box, Typography } from '@mui/material';
import React from 'react';

export const Loader = () => {
  return (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      minHeight='400px'
    >
      <Typography>Loading survey...</Typography>
    </Box>
  );
};
