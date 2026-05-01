import React, { useState, useEffect } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Button,
  Skeleton, Alert, List, ListItem, ListItemText, Divider, Chip,
} from '@mui/material';
import {
  Devices as DevicesIcon,
  Security as SecurityIcon,
  Warning as WarningIcon,
  NetworkCheck as NetworkIcon,
  ArrowForward as ArrowIcon,
  BugReport as BugIcon,
} from '@mui/icons-material';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip as ReTooltip, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { getReports } from '../services/api';
import StatCard from '../components/StatCard';
import RiskGauge from '../components/RiskGauge';
import PageHeader from '../components/PageHeader';
import SeverityChip from '../components/SeverityChip';

const RADAR_DATA = [
  { subject: 'Encryption', A: 72 },
  { subject: 'Auth', A: 58 },
  { subject: 'Firmware', A: 40 },
  { subject: 'Network', A: 65 },
  { subject: 'Devices', A: 50 },
  { subject: 'Config', A: 80 },
];

const TREND_DATA = Array.from({ length: 12 }, (_, i) => ({
  name: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i],
  risk: Math.floor(40 + Math.random() * 40),
  devices: Math.floor(5 + Math.random() * 15),
}));

const PIE_DATA = [
  { name: 'Safe', value: 4, color: '#00E676' },
  { name: 'Medium', value: 6, color: '#FFB300' },
  { name: 'Dangerous', value: 2, color: '#FF1744' },
];

export default function Dashboard() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getReports()
      .then(r => setReports(r.data.reports || []))
      .catch(() => setReports([]))
      .finally(() => setLoading(false));
  }, []);

  const scanReports = reports.filter(r => r.type === 'scan');
  const analysisReports = reports.filter(r => r.type === 'analysis');
  const auditReports = reports.filter(r => r.type === 'audit');
  const totalDevices = scanReports.reduce((s, r) => s + (r.data?.devices?.length || 0), 0);
  const lastRisk = analysisReports[0]?.data?.riskScore ?? auditReports[0]?.data?.riskScore ?? 0;
  const totalVulns = auditReports.reduce((s, r) => s + (r.data?.vulnerabilities?.length || 0), 0);

  const recentActivity = reports.slice(0, 6);

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Security Overview"
        subtitle="Real-time network security posture and threat analysis"
        action={
          <Button
            variant="contained"
            size="small"
            startIcon={<NetworkIcon />}
            onClick={() => navigate('/scan')}
          >
            New Scan
          </Button>
        }
      />

      {/* Top stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { title: 'Total Devices', value: loading ? '—' : totalDevices || '0', subtitle: 'Discovered across all scans', icon: <DevicesIcon />, color: '#00E5FF' },
          { title: 'Analyses Run', value: loading ? '—' : analysisReports.length, subtitle: 'Wi-Fi security assessments', icon: <SecurityIcon />, color: '#00E676' },
          { title: 'Vulnerabilities', value: loading ? '—' : totalVulns, subtitle: 'Across all audits', icon: <BugIcon />, color: '#FF1744' },
          { title: 'Reports Saved', value: loading ? '—' : reports.length, subtitle: 'Session history', icon: <WarningIcon />, color: '#FFB300' },
        ].map((s) => (
          <Grid item xs={6} md={3} key={s.title}>
            <StatCard {...s} loading={loading} />
          </Grid>
        ))}
      </Grid>

      {/* Risk gauge + charts */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* Risk score */}
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2,
              }}>
                CURRENT RISK POSTURE
              </Typography>
              {loading ? (
                <Skeleton variant="rectangular" height={120} sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
              ) : (
                <>
                  <Box sx={{ mb: 3 }}>
                    <RiskGauge score={lastRisk} size="large" />
                  </Box>
                  <Divider sx={{ borderColor: 'divider', my: 2 }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"JetBrains Mono"', fontSize: '0.72rem' }}>
                    {lastRisk === 0
                      ? 'No analyses run yet. Start a scan or run the Security Analyzer.'
                      : lastRisk <= 30
                        ? '✓ Your network security posture is strong.'
                        : lastRisk <= 70
                          ? '⚠ Moderate risk detected. Review recommendations.'
                          : '✕ High risk! Immediate action required.'}
                  </Typography>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Risk trend */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2,
              }}>
                RISK TREND (SIMULATED)
              </Typography>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={TREND_DATA} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
                  <defs>
                    <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: '#7BA7BC', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                  <YAxis domain={[0, 100]} tick={{ fill: '#7BA7BC', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                  <ReTooltip
                    contentStyle={{ background: '#0D1F38', border: '1px solid #00E5FF33', fontFamily: 'JetBrains Mono', fontSize: 11 }}
                    labelStyle={{ color: '#00E5FF' }}
                  />
                  <Area type="monotone" dataKey="risk" stroke="#00E5FF" strokeWidth={2} fill="url(#riskGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pie */}
        <Grid item xs={12} md={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1,
              }}>
                DEVICE RISK DISTRIBUTION
              </Typography>
              <ResponsiveContainer width="100%" height={190}>
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="45%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                    {PIE_DATA.map((entry, i) => (
                      <Cell key={i} fill={entry.color} opacity={0.85} />
                    ))}
                  </Pie>
                  <Legend
                    formatter={(v) => (
                      <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#7BA7BC' }}>{v}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Bottom row */}
      <Grid container spacing={2}>
        {/* Radar */}
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1,
              }}>
                SECURITY DIMENSIONS
              </Typography>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={RADAR_DATA}>
                  <PolarGrid stroke="rgba(0,229,255,0.15)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#7BA7BC', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                  <Radar name="Score" dataKey="A" stroke="#00E5FF" fill="#00E5FF" fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent activity */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                <Typography variant="caption" sx={{
                  fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                  letterSpacing: '0.15em', color: 'text.secondary',
                }}>
                  RECENT ACTIVITY
                </Typography>
                <Button size="small" endIcon={<ArrowIcon />} onClick={() => navigate('/reports')}
                  sx={{ fontSize: '0.65rem', fontFamily: '"Syne"', color: 'primary.main' }}>
                  All Reports
                </Button>
              </Box>

              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} variant="rectangular" height={48} sx={{ mb: 1, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
                ))
              ) : recentActivity.length === 0 ? (
                <Alert severity="info" sx={{ mt: 1 }}>
                  No activity yet. Run a scan or analysis to see results here.
                </Alert>
              ) : (
                <List dense disablePadding>
                  {recentActivity.map((r, i) => (
                    <React.Fragment key={r.id}>
                      <ListItem disablePadding sx={{ py: 0.75 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                          <Chip
                            label={r.type.toUpperCase()}
                            size="small"
                            sx={{
                              height: 18, fontSize: '0.58rem', fontFamily: '"JetBrains Mono"', fontWeight: 700,
                              letterSpacing: '0.08em', minWidth: 56,
                              background: r.type === 'scan' ? 'rgba(0,229,255,0.1)' : r.type === 'analysis' ? 'rgba(0,230,118,0.1)' : 'rgba(255,179,0,0.1)',
                              color: r.type === 'scan' ? 'primary.main' : r.type === 'analysis' ? 'success.main' : 'warning.main',
                            }}
                          />
                          <ListItemText
                            primary={r.title}
                            primaryTypographyProps={{ fontSize: '0.78rem', fontFamily: '"JetBrains Mono"', color: 'text.primary', noWrap: true }}
                            secondary={new Date(r.createdAt).toLocaleString()}
                            secondaryTypographyProps={{ fontSize: '0.68rem', fontFamily: '"JetBrains Mono"', color: 'text.secondary' }}
                          />
                        </Box>
                      </ListItem>
                      {i < recentActivity.length - 1 && <Divider sx={{ borderColor: 'divider' }} />}
                    </React.Fragment>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
