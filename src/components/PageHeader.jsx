import React from 'react';
import { Box, Typography, Divider } from '@mui/material';

export default function PageHeader({ title, subtitle, action }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', mb: 1.5 }}>
        <Box>
          <Typography variant="h4" sx={{
            fontFamily: '"Syne", sans-serif', fontWeight: 800,
            fontSize: { xs: '1.5rem', md: '1.8rem' },
            background: 'linear-gradient(135deg, #E8F4F8 0%, #00E5FF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.25, fontSize: '0.78rem' }}>
              {subtitle}
            </Typography>
          )}
        </Box>
        {action && <Box>{action}</Box>}
      </Box>
      <Divider sx={{ borderColor: 'rgba(0,229,255,0.15)' }} />
    </Box>
  );
}
