import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

function getRiskColor(score) {
  if (score <= 30) return '#00E676';
  if (score <= 70) return '#FFB300';
  return '#FF1744';
}

function getRiskLabel(score) {
  if (score <= 30) return 'SAFE';
  if (score <= 70) return 'MEDIUM';
  return 'DANGEROUS';
}

export default function RiskGauge({ score, size = 'medium', showLabel = true }) {
  const color = getRiskColor(score);
  const label = getRiskLabel(score);
  const isLarge = size === 'large';

  return (
    <Box sx={{ width: '100%' }}>
      {showLabel && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
          <Typography variant="caption" sx={{
            fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: isLarge ? '0.75rem' : '0.65rem',
            color: 'text.secondary', letterSpacing: '0.12em',
          }}>
            RISK SCORE
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{
              fontFamily: '"JetBrains Mono"', fontWeight: 700,
              fontSize: isLarge ? '1.6rem' : '1.1rem', color, lineHeight: 1,
            }}>
              {score}
            </Typography>
            <Typography variant="caption" sx={{
              fontFamily: '"Syne", sans-serif', fontWeight: 700, fontSize: '0.65rem',
              color, letterSpacing: '0.15em', border: `1px solid ${color}33`,
              px: 0.75, py: 0.25, borderRadius: 0.5, background: `${color}11`,
            }}>
              {label}
            </Typography>
          </Box>
        </Box>
      )}

      <Box sx={{ position: 'relative' }}>
        <LinearProgress
          variant="determinate"
          value={score}
          sx={{
            height: isLarge ? 10 : 6,
            borderRadius: 1,
            backgroundColor: 'rgba(255,255,255,0.06)',
            '& .MuiLinearProgress-bar': {
              borderRadius: 1,
              background: score <= 30
                ? 'linear-gradient(90deg, #00B248, #00E676)'
                : score <= 70
                  ? 'linear-gradient(90deg, #C68400, #FFB300)'
                  : 'linear-gradient(90deg, #C4001D, #FF1744)',
              boxShadow: `0 0 12px ${color}66`,
            },
          }}
        />
        {/* Threshold markers */}
        <Box sx={{ position: 'absolute', top: 0, left: '30%', width: '1px', height: '100%', background: 'rgba(255,255,255,0.15)' }} />
        <Box sx={{ position: 'absolute', top: 0, left: '70%', width: '1px', height: '100%', background: 'rgba(255,255,255,0.15)' }} />
      </Box>

      {isLarge && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 0.5 }}>
          {['0', '30', '70', '100'].map((v) => (
            <Typography key={v} variant="caption" sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.6rem', color: 'text.secondary' }}>
              {v}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
}
