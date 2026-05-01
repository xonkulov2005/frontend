import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, TextField, Button,
  MenuItem, Slider, Switch, FormControlLabel, Divider, Alert,
  List, ListItem, Accordion, AccordionSummary, AccordionDetails,
  Chip, LinearProgress, Skeleton, Tab, Tabs,
} from '@mui/material';
import {
  Security as SecurityIcon,
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  Router as RouterIcon,
  Lightbulb as TipIcon,
} from '@mui/icons-material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip,
  ResponsiveContainer, RadialBarChart, RadialBar,
} from 'recharts';
import { analyzeWifi, auditRouter } from '../services/api';
import PageHeader from '../components/PageHeader';
import RiskGauge from '../components/RiskGauge';
import SeverityChip from '../components/SeverityChip';
import { useSnackbar } from '../components/SnackbarProvider';

const ENCRYPTIONS = ['Open', 'WEP', 'WPA', 'WPA2', 'WPA3'];
const ENCRYPTION_COLORS = { Open: '#FF1744', WEP: '#FF1744', WPA: '#FF6D00', WPA2: '#FFB300', WPA3: '#00E676' };

export default function SecurityAnalyzer() {
  const [tab, setTab] = useState(0);
  const showSnack = useSnackbar();

  // Wi-Fi form
  const [wifiForm, setWifiForm] = useState({
    ssid: 'MyHomeNetwork', encryption: 'WPA2', passwordLength: 10,
    wpsEnabled: false, hiddenSsid: false,
  });
  const [wifiResult, setWifiResult] = useState(null);
  const [wifiLoading, setWifiLoading] = useState(false);

  // Audit form
  const [auditForm, setAuditForm] = useState({
    username: 'admin', password: 'admin', wpsEnabled: true,
    firmwareVersion: '3.4.2', firmwareDate: '2021-06-15',
    remoteManagement: false, upnpEnabled: true, dnsServers: ['8.8.8.8', '8.8.4.4'],
  });
  const [auditResult, setAuditResult] = useState(null);
  const [auditLoading, setAuditLoading] = useState(false);

  const handleWifiAnalyze = async () => {
    setWifiLoading(true);
    setWifiResult(null);
    try {
      const res = await analyzeWifi(wifiForm);
      setWifiResult(res.data);
      showSnack('Wi-Fi analysis complete', 'success');
    } catch {
      showSnack('Analysis failed — check backend', 'error');
    } finally {
      setWifiLoading(false);
    }
  };

  const handleAudit = async () => {
    setAuditLoading(true);
    setAuditResult(null);
    try {
      const res = await auditRouter({
        ...auditForm,
        dnsServers: typeof auditForm.dnsServers === 'string'
          ? auditForm.dnsServers.split(',').map(s => s.trim())
          : auditForm.dnsServers,
      });
      setAuditResult(res.data);
      showSnack('Router audit complete', 'success');
    } catch {
      showSnack('Audit failed — check backend', 'error');
    } finally {
      setAuditLoading(false);
    }
  };

  const priorityColor = { critical: '#FF1744', high: '#FF6D00', medium: '#FFB300', info: '#00E5FF' };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Security Analyzer"
        subtitle="Evaluate Wi-Fi strength and audit router configuration"
      />

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{
            '& .MuiTab-root': { fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.1em', color: 'text.secondary' },
            '& .Mui-selected': { color: 'primary.main' },
            '& .MuiTabs-indicator': { backgroundColor: 'primary.main' },
          }}
        >
          <Tab label="Wi-Fi Analyzer" icon={<SecurityIcon sx={{ fontSize: 16 }} />} iconPosition="start" />
          <Tab label="Router Audit" icon={<RouterIcon sx={{ fontSize: 16 }} />} iconPosition="start" />
        </Tabs>
      </Box>

      {/* ── Tab 0: Wi-Fi Analyzer ── */}
      {tab === 0 && (
        <Grid container spacing={2}>
          {/* Form */}
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2 }}>
                  NETWORK PARAMETERS
                </Typography>

                <TextField fullWidth label="SSID (Network Name)" value={wifiForm.ssid}
                  onChange={(e) => setWifiForm(f => ({ ...f, ssid: e.target.value }))}
                  size="small" sx={{ mb: 2 }} />

                <TextField fullWidth select label="Encryption Type" value={wifiForm.encryption}
                  onChange={(e) => setWifiForm(f => ({ ...f, encryption: e.target.value }))}
                  size="small" sx={{ mb: 2 }}>
                  {ENCRYPTIONS.map(e => (
                    <MenuItem key={e} value={e}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: ENCRYPTION_COLORS[e] }} />
                        {e}
                      </Box>
                    </MenuItem>
                  ))}
                </TextField>

                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 600, fontSize: '0.7rem', color: 'text.secondary' }}>
                      Password Length
                    </Typography>
                    <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.8rem', color: 'primary.main', fontWeight: 700 }}>
                      {wifiForm.passwordLength} chars
                    </Typography>
                  </Box>
                  <Slider
                    value={wifiForm.passwordLength}
                    onChange={(_, v) => setWifiForm(f => ({ ...f, passwordLength: v }))}
                    min={1} max={32} step={1}
                    marks={[{ value: 8, label: '8' }, { value: 16, label: '16' }, { value: 24, label: '24' }]}
                    sx={{
                      color: 'primary.main',
                      '& .MuiSlider-markLabel': { fontFamily: '"JetBrains Mono"', fontSize: '0.65rem', color: 'text.secondary' },
                    }}
                  />
                </Box>

                <FormControlLabel
                  control={<Switch size="small" checked={wifiForm.wpsEnabled} onChange={(e) => setWifiForm(f => ({ ...f, wpsEnabled: e.target.checked }))} color="warning" />}
                  label={<Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 600, fontSize: '0.72rem' }}>WPS Enabled</Typography>}
                  sx={{ display: 'flex', mb: 1 }}
                />
                <FormControlLabel
                  control={<Switch size="small" checked={wifiForm.hiddenSsid} onChange={(e) => setWifiForm(f => ({ ...f, hiddenSsid: e.target.checked }))} />}
                  label={<Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 600, fontSize: '0.72rem' }}>Hidden SSID</Typography>}
                  sx={{ display: 'flex', mb: 2.5 }}
                />

                <Button fullWidth variant="contained" onClick={handleWifiAnalyze} disabled={wifiLoading} startIcon={<SecurityIcon />}>
                  {wifiLoading ? 'Analyzing...' : 'Analyze Security'}
                </Button>
                {wifiLoading && <LinearProgress sx={{ mt: 1.5 }} />}
              </CardContent>
            </Card>
          </Grid>

          {/* Results */}
          <Grid item xs={12} md={8}>
            {wifiLoading && (
              <Card>
                <CardContent sx={{ p: 2.5 }}>
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} variant="rectangular" height={40} sx={{ mb: 1.5, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
                  ))}
                </CardContent>
              </Card>
            )}

            {!wifiLoading && !wifiResult && (
              <Card>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300, gap: 2 }}>
                  <SecurityIcon sx={{ fontSize: 56, color: 'rgba(0,229,255,0.15)' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                    Configure the network parameters and click Analyze Security.
                  </Typography>
                </CardContent>
              </Card>
            )}

            {wifiResult && !wifiLoading && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Score + chart */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Card>
                      <CardContent sx={{ p: 2.5 }}>
                        <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2 }}>
                          SECURITY ASSESSMENT
                        </Typography>
                        <RiskGauge score={wifiResult.riskScore} size="large" />
                        <Divider sx={{ borderColor: 'divider', my: 1.5 }} />
                        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                          <Chip label={wifiResult.encryption} size="small" sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.7rem', background: `${ENCRYPTION_COLORS[wifiResult.encryption]}22`, color: ENCRYPTION_COLORS[wifiResult.encryption], border: `1px solid ${ENCRYPTION_COLORS[wifiResult.encryption]}44` }} />
                          <Chip label={`${wifiResult.passwordLength} chars`} size="small" sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.7rem' }} />
                          <Chip label={wifiResult.strength} size="small" color={wifiResult.strength === 'Strong' ? 'success' : wifiResult.strength === 'Medium' ? 'warning' : 'error'} sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.7rem' }} />
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent sx={{ p: 2.5 }}>
                        <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1 }}>
                          FACTOR BREAKDOWN
                        </Typography>
                        <ResponsiveContainer width="100%" height={150}>
                          <BarChart data={[
                            { name: 'Encrypt', value: { Open: 100, WEP: 85, WPA: 60, WPA2: 30, WPA3: 10 }[wifiResult.encryption] || 50 },
                            { name: 'Password', value: wifiResult.passwordLength < 8 ? 70 : wifiResult.passwordLength < 12 ? 40 : 10 },
                            { name: 'WPS', value: wifiResult.vulnerabilities.some(v => v.title.includes('WPS')) ? 60 : 0 },
                            { name: 'SSID', value: wifiResult.vulnerabilities.some(v => v.title.includes('SSID')) ? 20 : 0 },
                          ]} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: '#7BA7BC', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                            <YAxis domain={[0, 100]} tick={{ fill: '#7BA7BC', fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                            <ReTooltip contentStyle={{ background: '#0D1F38', border: '1px solid #00E5FF33', fontFamily: 'JetBrains Mono', fontSize: 11 }} />
                            <Bar dataKey="value" fill="#00E5FF" opacity={0.8} radius={[2, 2, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                {/* Vulnerabilities */}
                {wifiResult.vulnerabilities.length > 0 && (
                  <Card>
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
                        VULNERABILITIES DETECTED
                      </Typography>
                      {wifiResult.vulnerabilities.map((v, i) => (
                        <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 1.5, p: 1.5, border: '1px solid rgba(255,23,68,0.15)', borderRadius: 1, background: 'rgba(255,23,68,0.04)' }}>
                          <Box sx={{ pt: 0.25 }}><SeverityChip severity={v.severity} /></Box>
                          <Box>
                            <Typography sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.82rem', mb: 0.25 }}>{v.title}</Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.5 }}>{v.description}</Typography>
                          </Box>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Strengths */}
                {wifiResult.strengths.length > 0 && (
                  <Card>
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
                        SECURITY STRENGTHS
                      </Typography>
                      {wifiResult.strengths.map((s, i) => (
                        <Box key={i} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                          <CheckIcon sx={{ color: 'success.main', fontSize: 18, mt: 0.1 }} />
                          <Typography variant="body2" sx={{ color: 'text.secondary' }}>{s}</Typography>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Recommendations */}
                <Card>
                  <CardContent sx={{ p: 2.5 }}>
                    <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
                      ACTIONABLE RECOMMENDATIONS
                    </Typography>
                    {wifiResult.recommendations.map((r, i) => (
                      <Box key={i} sx={{ display: 'flex', gap: 1.5, mb: 1.25, alignItems: 'flex-start' }}>
                        <TipIcon sx={{ fontSize: 16, color: priorityColor[r.priority] || '#00E5FF', mt: 0.2 }} />
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.25 }}>
                            <SeverityChip severity={r.priority} />
                            <Typography sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.8rem' }}>{r.action}</Typography>
                          </Box>
                          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>Impact: {r.impact}</Typography>
                        </Box>
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Box>
            )}
          </Grid>
        </Grid>
      )}

      {/* ── Tab 1: Router Audit ── */}
      {tab === 1 && (
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent sx={{ p: 2.5 }}>
                <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2 }}>
                  ROUTER PARAMETERS
                </Typography>

                {[
                  { label: 'Admin Username', key: 'username' },
                  { label: 'Admin Password', key: 'password', type: 'password' },
                  { label: 'Firmware Version', key: 'firmwareVersion' },
                ].map(f => (
                  <TextField key={f.key} fullWidth label={f.label} type={f.type || 'text'}
                    value={auditForm[f.key]}
                    onChange={(e) => setAuditForm(p => ({ ...p, [f.key]: e.target.value }))}
                    size="small" sx={{ mb: 2 }} />
                ))}

                <TextField fullWidth label="Firmware Date" type="date" value={auditForm.firmwareDate}
                  onChange={(e) => setAuditForm(p => ({ ...p, firmwareDate: e.target.value }))}
                  size="small" sx={{ mb: 2 }} InputLabelProps={{ shrink: true }} />

                <TextField fullWidth label="DNS Servers (comma-separated)" value={Array.isArray(auditForm.dnsServers) ? auditForm.dnsServers.join(', ') : auditForm.dnsServers}
                  onChange={(e) => setAuditForm(p => ({ ...p, dnsServers: e.target.value }))}
                  size="small" sx={{ mb: 2 }} />

                {[
                  { key: 'wpsEnabled', label: 'WPS Enabled', color: 'warning' },
                  { key: 'remoteManagement', label: 'Remote Management', color: 'error' },
                  { key: 'upnpEnabled', label: 'UPnP Enabled', color: 'warning' },
                ].map(s => (
                  <FormControlLabel key={s.key}
                    control={<Switch size="small" checked={auditForm[s.key]} onChange={(e) => setAuditForm(p => ({ ...p, [s.key]: e.target.checked }))} color={s.color} />}
                    label={<Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 600, fontSize: '0.72rem' }}>{s.label}</Typography>}
                    sx={{ display: 'flex', mb: 0.75 }}
                  />
                ))}

                <Button fullWidth variant="contained" onClick={handleAudit} disabled={auditLoading} startIcon={<RouterIcon />} sx={{ mt: 2 }}>
                  {auditLoading ? 'Auditing...' : 'Run Security Audit'}
                </Button>
                {auditLoading && <LinearProgress sx={{ mt: 1.5 }} />}
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={8}>
            {auditLoading && (
              <Card><CardContent sx={{ p: 2.5 }}>
                {[...Array(5)].map((_, i) => <Skeleton key={i} variant="rectangular" height={40} sx={{ mb: 1.5, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />)}
              </CardContent></Card>
            )}

            {!auditLoading && !auditResult && (
              <Card>
                <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300, gap: 2 }}>
                  <RouterIcon sx={{ fontSize: 56, color: 'rgba(0,229,255,0.15)' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                    Fill in your router configuration details and run the audit.
                  </Typography>
                </CardContent>
              </Card>
            )}

            {auditResult && !auditLoading && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Summary row */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={7}>
                    <Card>
                      <CardContent sx={{ p: 2.5 }}>
                        <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2 }}>
                          AUDIT RISK SCORE
                        </Typography>
                        <RiskGauge score={auditResult.riskScore} size="large" />
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={5}>
                    <Card sx={{ height: '100%' }}>
                      <CardContent sx={{ p: 2.5 }}>
                        <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
                          AUDIT SUMMARY
                        </Typography>
                        {[
                          { label: 'Checks Run', value: auditResult.summary.total, color: '#00E5FF' },
                          { label: 'Failed', value: auditResult.summary.failed, color: '#FF1744' },
                          { label: 'Passed', value: auditResult.summary.passed, color: '#00E676' },
                          { label: 'Critical', value: auditResult.summary.critical, color: '#FF1744' },
                        ].map(s => (
                          <Box key={s.label} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
                            <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"JetBrains Mono"', fontSize: '0.72rem' }}>{s.label}</Typography>
                            <Typography sx={{ fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: '0.85rem', color: s.color }}>{s.value}</Typography>
                          </Box>
                        ))}
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                {/* Vulnerabilities accordion */}
                {auditResult.vulnerabilities.length > 0 && (
                  <Card>
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
                        VULNERABILITIES ({auditResult.vulnerabilities.length})
                      </Typography>
                      {auditResult.vulnerabilities.map((v, i) => (
                        <Accordion key={i} disableGutters sx={{ background: 'rgba(255,23,68,0.04)', border: '1px solid rgba(255,23,68,0.15)', mb: 1, borderRadius: '4px !important', '&:before': { display: 'none' } }}>
                          <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: 'text.secondary', fontSize: 18 }} />} sx={{ minHeight: 48, px: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                              <SeverityChip severity={v.severity} />
                              <Typography sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.82rem' }}>{v.title}</Typography>
                              {v.cvss && (
                                <Chip label={`CVSS ${v.cvss}`} size="small" sx={{ ml: 'auto', mr: 1, fontFamily: '"JetBrains Mono"', fontSize: '0.65rem', background: 'rgba(255,109,0,0.1)', color: '#FF6D00', border: '1px solid rgba(255,109,0,0.2)' }} />
                              )}
                            </Box>
                          </AccordionSummary>
                          <AccordionDetails sx={{ px: 2, pt: 0, pb: 1.5 }}>
                            <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.78rem', lineHeight: 1.6 }}>{v.description}</Typography>
                            {v.id && (
                              <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"JetBrains Mono"', fontSize: '0.65rem', display: 'block', mt: 0.75, opacity: 0.6 }}>
                                Ref: {v.id}
                              </Typography>
                            )}
                          </AccordionDetails>
                        </Accordion>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Passed checks */}
                {auditResult.passed.length > 0 && (
                  <Card>
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography variant="caption" sx={{ fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 1.5 }}>
                        PASSED CHECKS
                      </Typography>
                      {auditResult.passed.map((p, i) => (
                        <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.75 }}>
                          <CheckIcon sx={{ color: 'success.main', fontSize: 16 }} />
                          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.78rem' }}>{p}</Typography>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </Box>
            )}
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
