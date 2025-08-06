import React, { FC } from 'react';
import { Box, Typography, LinearProgress, IconButton } from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

interface HeaderProps {
  progress: number;
  onClose: () => void;
}

export const Header: FC<HeaderProps> = ({ progress, onClose }) => {
  return (
    <Box sx={{ p: 3, pb: 2 }}>
      <Box
        display='flex'
        justifyContent='space-between'
        alignItems='center'
        mb={2}
      >
        <Typography
          variant='h6'
          fontWeight='bold'
          color='text.primary'
        >
          COMPLETE SURVEY
        </Typography>
        {onClose && (
          <IconButton
            onClick={onClose}
            size='small'
            sx={{ color: 'text.secondary' }}
          >
            <CloseIcon />
          </IconButton>
        )}
      </Box>
      <Box
        display='flex'
        alignItems='center'
        gap={1}
        mb={2}
      >
        <Typography
          variant='body2'
          color='text.secondary'
        >
          Earn +25
        </Typography>
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            bgcolor: '#FF9500',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
          }}
        >
          🪙
        </Box>
      </Box>
      <Box
        display='flex'
        alignItems='center'
        gap={2}
      >
        <LinearProgress
          variant='determinate'
          value={progress}
          sx={{
            flexGrow: 1,
            height: 8,
            borderRadius: 4,
            bgcolor: '#e0e0e0',
            '& .MuiLinearProgress-bar': {
              bgcolor: '#1976d2',
              borderRadius: 4,
            },
          }}
        />
        <Typography
          variant='body2'
          color='text.secondary'
          fontWeight='medium'
        >
          {Math.round(progress)}/100%
        </Typography>
      </Box>
    </Box>
  );
};
