import React from 'react';
import { Chip } from '@mui/material';

const SEVERITY_CONFIG = {
  critical: { label: 'CRITICAL', color: '#FF1744', bg: 'rgba(255,23,68,0.12)' },
  high:     { label: 'HIGH',     color: '#FF6D00', bg: 'rgba(255,109,0,0.12)' },
  medium:   { label: 'MEDIUM',   color: '#FFB300', bg: 'rgba(255,179,0,0.12)' },
  low:      { label: 'LOW',      color: '#00E676', bg: 'rgba(0,230,118,0.12)' },
  info:     { label: 'INFO',     color: '#00E5FF', bg: 'rgba(0,229,255,0.12)' },
};

export default function SeverityChip({ severity }) {
  const cfg = SEVERITY_CONFIG[severity] || SEVERITY_CONFIG.info;
  return (
    <Chip
      label={cfg.label}
      size="small"
      sx={{
        height: 20,
        fontSize: '0.6rem',
        fontFamily: '"JetBrains Mono"',
        fontWeight: 700,
        letterSpacing: '0.1em',
        color: cfg.color,
        background: cfg.bg,
        border: `1px solid ${cfg.color}44`,
      }}
    />
  );
}
