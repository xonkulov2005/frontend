import React from 'react';
import { Card, CardContent, Box, Typography, Skeleton } from '@mui/material';

export default function StatCard({ title, value, subtitle, icon, color = '#00E5FF', loading = false, trend }) {
  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      {/* Glow accent */}
      <Box sx={{
        position: 'absolute', top: -20, right: -20, width: 80, height: 80,
        borderRadius: '50%', background: `${color}18`, filter: 'blur(20px)',
        pointerEvents: 'none',
      }} />
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <Typography variant="caption" sx={{
            fontFamily: '"Syne", sans-serif', fontWeight: 700,
            fontSize: '0.65rem', letterSpacing: '0.15em',
            color: 'text.secondary', textTransform: 'uppercase',
          }}>
            {title}
          </Typography>
          {icon && (
            <Box sx={{
              color,
              '& .MuiSvgIcon-root': { fontSize: 18, opacity: 0.8 },
            }}>
              {icon}
            </Box>
          )}
        </Box>

        {loading ? (
          <>
            <Skeleton variant="text" width="60%" sx={{ fontSize: '2rem', bgcolor: 'rgba(255,255,255,0.05)' }} />
            <Skeleton variant="text" width="80%" sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
          </>
        ) : (
          <>
            <Typography sx={{
              fontFamily: '"JetBrains Mono", monospace', fontWeight: 700,
              fontSize: '2rem', color, lineHeight: 1.1,
              textShadow: `0 0 20px ${color}44`,
            }}>
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" sx={{
                color: 'text.secondary', fontFamily: '"JetBrains Mono"',
                fontSize: '0.7rem', display: 'block', mt: 0.5,
              }}>
                {subtitle}
              </Typography>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
