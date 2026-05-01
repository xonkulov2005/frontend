import React, { useState, useEffect, useCallback } from 'react';
import {
  Box, Card, CardContent, Typography, Grid, Chip, Button,
  Dialog, DialogTitle, DialogContent, DialogActions, Divider,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Alert, Skeleton, TextField, MenuItem, LinearProgress,
} from '@mui/material';
import {
  Assessment as ReportIcon,
  NetworkCheck as ScanIcon,
  Security as AnalyzeIcon,
  Router as AuditIcon,
  Refresh as RefreshIcon,
  OpenInNew as OpenIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { getReports, getReportById } from '../services/api';
import PageHeader from '../components/PageHeader';
import RiskGauge from '../components/RiskGauge';
import SeverityChip from '../components/SeverityChip';
import { useSnackbar } from '../components/SnackbarProvider';

const TYPE_CONFIG = {
  scan:     { label: 'SCAN',     icon: <ScanIcon sx={{ fontSize: 16 }} />,    color: '#00E5FF', bg: 'rgba(0,229,255,0.1)' },
  analysis: { label: 'ANALYSIS', icon: <AnalyzeIcon sx={{ fontSize: 16 }} />, color: '#00E676', bg: 'rgba(0,230,118,0.1)' },
  audit:    { label: 'AUDIT',    icon: <AuditIcon sx={{ fontSize: 16 }} />,   color: '#FFB300', bg: 'rgba(255,179,0,0.1)' },
};

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const showSnack = useSnackbar();

  const fetchReports = useCallback(() => {
    setLoading(true);
    getReports()
      .then(r => setReports(r.data.reports || []))
      .catch(() => { showSnack('Failed to load reports', 'error'); setReports([]); })
      .finally(() => setLoading(false));
  }, [showSnack]);

  useEffect(() => { fetchReports(); }, [fetchReports]);

  const filtered = filter === 'all' ? reports : reports.filter(r => r.type === filter);

  const openDetail = (report) => {
    setSelected(report);
    setDialogOpen(true);
  };

  const getRiskColor = (score) => score <= 30 ? '#00E676' : score <= 70 ? '#FFB300' : '#FF1744';

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Reports"
        subtitle="Timestamped history of all scans, analyses, and audits"
        action={
          <Button size="small" startIcon={<RefreshIcon />} onClick={fetchReports} sx={{ color: 'primary.main', fontFamily: '"Syne"' }}>
            Refresh
          </Button>
        }
      />

      {/* Stats */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: 'Total Reports', value: reports.length, color: '#00E5FF' },
          { label: 'Scans', value: reports.filter(r => r.type === 'scan').length, color: '#00E5FF' },
          { label: 'Analyses', value: reports.filter(r => r.type === 'analysis').length, color: '#00E676' },
          { label: 'Audits', value: reports.filter(r => r.type === 'audit').length, color: '#FFB300' },
        ].map(s => (
          <Grid item xs={6} sm={3} key={s.label}>
            <Card>
              <CardContent sx={{ p: 2 }}>
                <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block' }}>
                  {s.label}
                </Typography>
                {loading
                  ? <Skeleton variant="text" width={40} sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
                  : <Typography sx={{ fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: '1.6rem', color: s.color, lineHeight: 1.2 }}>{s.value}</Typography>
                }
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Filter */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
        <FilterIcon sx={{ color: 'text.secondary', fontSize: 18 }} />
        {['all', 'scan', 'analysis', 'audit'].map(f => (
          <Chip
            key={f}
            label={f.toUpperCase()}
            size="small"
            clickable
            onClick={() => setFilter(f)}
            variant={filter === f ? 'filled' : 'outlined'}
            color={filter === f ? 'primary' : 'default'}
            sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.68rem', height: 24 }}
          />
        ))}
      </Box>

      {/* Table */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {['Timestamp', 'Type', 'Title', 'Risk / Details', 'Actions'].map(h => (
                    <TableCell key={h}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading && [...Array(5)].map((_, i) => (
                  <TableRow key={i}>
                    {[...Array(5)].map((_, j) => (
                      <TableCell key={j}>
                        <Skeleton variant="text" sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}

                {!loading && filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} sx={{ textAlign: 'center', py: 6 }}>
                      <Alert severity="info" sx={{ display: 'inline-flex', maxWidth: 400 }}>
                        No reports found. Run a scan or analysis to generate reports.
                      </Alert>
                    </TableCell>
                  </TableRow>
                )}

                {!loading && filtered.map((report) => {
                  const cfg = TYPE_CONFIG[report.type] || TYPE_CONFIG.analysis;
                  const riskScore = report.data?.riskScore;
                  return (
                    <TableRow key={report.id} sx={{ '&:hover': { background: 'rgba(0,229,255,0.03)' } }}>
                      <TableCell>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.72rem', color: 'text.secondary', whiteSpace: 'nowrap' }}>
                          {new Date(report.createdAt).toLocaleString()}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          icon={cfg.icon}
                          label={cfg.label}
                          size="small"
                          sx={{
                            height: 22, fontSize: '0.62rem', fontFamily: '"JetBrains Mono"', fontWeight: 700,
                            background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}33`,
                            '& .MuiChip-icon': { color: cfg.color, fontSize: 14 },
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.78rem', maxWidth: 280, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {report.title}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        {riskScore !== undefined ? (
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography sx={{ fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: '0.85rem', color: getRiskColor(riskScore), minWidth: 28 }}>
                              {riskScore}
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={riskScore}
                              sx={{
                                width: 60, height: 4, borderRadius: 1,
                                backgroundColor: 'rgba(255,255,255,0.06)',
                                '& .MuiLinearProgress-bar': {
                                  background: riskScore <= 30 ? '#00E676' : riskScore <= 70 ? '#FFB300' : '#FF1744',
                                },
                              }}
                            />
                          </Box>
                        ) : (
                          <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.72rem', color: 'text.secondary' }}>
                            {report.data?.devices?.length ? `${report.data.devices.length} devices` : '—'}
                          </Typography>
                        )}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          startIcon={<OpenIcon sx={{ fontSize: 14 }} />}
                          onClick={() => openDetail(report)}
                          sx={{ fontSize: '0.65rem', fontFamily: '"Syne"', color: 'primary.main', fontWeight: 700 }}
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { background: '#0A1628', border: '1px solid rgba(0,229,255,0.2)', maxHeight: '85vh' } }}
      >
        {selected && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ color: TYPE_CONFIG[selected.type]?.color }}>
                  {TYPE_CONFIG[selected.type]?.icon}
                </Box>
                <Typography sx={{ fontFamily: '"Syne"', fontWeight: 800, fontSize: '1rem', color: TYPE_CONFIG[selected.type]?.color }}>
                  {selected.title}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ fontFamily: '"JetBrains Mono"', color: 'text.secondary', fontSize: '0.7rem' }}>
                {new Date(selected.createdAt).toLocaleString()} · ID: {selected.id.slice(0, 8)}...
              </Typography>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'divider' }}>
              <ReportDetail report={selected} />
            </DialogContent>
            <DialogActions sx={{ px: 2.5 }}>
              <Button onClick={() => setDialogOpen(false)} sx={{ fontFamily: '"Syne"', color: 'text.secondary' }}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}

function ReportDetail({ report }) {
  const { type, data } = report;

  if (type === 'scan') {
    return (
      <Box>
        <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
          DEVICES — {data.devices?.length || 0} FOUND ON {data.ipRange}
        </Typography>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                {['IP', 'MAC', 'Device Type', 'Vendor', 'Risk'].map(h => <TableCell key={h}>{h}</TableCell>)}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.devices?.map(d => (
                <TableRow key={d.id}>
                  <TableCell><Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.78rem', color: 'primary.main' }}>{d.ip}</Typography></TableCell>
                  <TableCell><Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem', color: 'text.secondary' }}>{d.mac}</Typography></TableCell>
                  <TableCell><Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem' }}>{d.deviceType}</Typography></TableCell>
                  <TableCell><Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem', color: 'text.secondary' }}>{d.vendor}</Typography></TableCell>
                  <TableCell>
                    <Typography sx={{ fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: '0.8rem', color: d.riskScore <= 30 ? '#00E676' : d.riskScore <= 70 ? '#FFB300' : '#FF1744' }}>
                      {d.riskScore}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    );
  }

  if (type === 'analysis') {
    return (
      <Box>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {[
            ['SSID', data.ssid],
            ['Encryption', data.encryption],
            ['Password Length', `${data.passwordLength} chars`],
            ['Strength', data.strength],
          ].map(([k, v]) => (
            <Grid item xs={6} key={k}>
              <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.12em', color: 'text.secondary', display: 'block' }}>{k}</Typography>
              <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.85rem', fontWeight: 600 }}>{v}</Typography>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ mb: 2 }}><RiskGauge score={data.riskScore} size="large" /></Box>
        {data.vulnerabilities?.length > 0 && (
          <>
            <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1 }}>
              VULNERABILITIES
            </Typography>
            {data.vulnerabilities.map((v, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1, mb: 1, p: 1.25, border: '1px solid rgba(255,23,68,0.15)', borderRadius: 1 }}>
                <SeverityChip severity={v.severity} />
                <Box>
                  <Typography sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.8rem' }}>{v.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.73rem' }}>{v.description}</Typography>
                </Box>
              </Box>
            ))}
          </>
        )}
      </Box>
    );
  }

  if (type === 'audit') {
    return (
      <Box>
        <Box sx={{ mb: 2 }}><RiskGauge score={data.riskScore} size="large" /></Box>
        {data.vulnerabilities?.length > 0 && (
          <>
            <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1 }}>
              VULNERABILITIES
            </Typography>
            {data.vulnerabilities.map((v, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1, mb: 1, p: 1.25, border: '1px solid rgba(255,23,68,0.15)', borderRadius: 1 }}>
                <SeverityChip severity={v.severity} />
                <Box>
                  <Typography sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.8rem' }}>{v.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.73rem' }}>{v.description}</Typography>
                </Box>
              </Box>
            ))}
          </>
        )}
        {data.passed?.length > 0 && (
          <>
            <Divider sx={{ borderColor: 'divider', my: 1.5 }} />
            <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1 }}>
              PASSED CHECKS
            </Typography>
            {data.passed.map((p, i) => (
              <Typography key={i} variant="body2" sx={{ color: 'success.main', fontFamily: '"JetBrains Mono"', fontSize: '0.75rem', mb: 0.5 }}>✓ {p}</Typography>
            ))}
          </>
        )}
      </Box>
    );
  }

  return <Typography sx={{ color: 'text.secondary' }}>No detail view for this report type.</Typography>;
}
