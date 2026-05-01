import React, { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, TextField, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, LinearProgress, Alert, Skeleton, Dialog, DialogTitle,
  DialogContent, DialogActions, List, ListItem, ListItemText, Divider,
} from '@mui/material';
import {
  NetworkCheck as ScanIcon,
  Router as RouterIcon,
  Smartphone as PhoneIcon,
  Computer as ComputerIcon,
  Tv as TvIcon,
  DeviceHub as IoTIcon,
  Print as PrintIcon,
  Storage as StorageIcon,
  Videocam as CameraIcon,
  Laptop as LaptopIcon,
  TabletMac as TabletIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { scanNetwork } from '../services/api';
import PageHeader from '../components/PageHeader';
import RiskGauge from '../components/RiskGauge';
import SeverityChip from '../components/SeverityChip';
import { useSnackbar } from '../components/SnackbarProvider';

const DEVICE_ICONS = {
  Router: <RouterIcon sx={{ fontSize: 18 }} />,
  Smartphone: <PhoneIcon sx={{ fontSize: 18 }} />,
  Laptop: <LaptopIcon sx={{ fontSize: 18 }} />,
  'Desktop PC': <ComputerIcon sx={{ fontSize: 18 }} />,
  'Smart TV': <TvIcon sx={{ fontSize: 18 }} />,
  'IoT Device': <IoTIcon sx={{ fontSize: 18 }} />,
  Printer: <PrintIcon sx={{ fontSize: 18 }} />,
  'NAS Storage': <StorageIcon sx={{ fontSize: 18 }} />,
  'IP Camera': <CameraIcon sx={{ fontSize: 18 }} />,
  Tablet: <TabletIcon sx={{ fontSize: 18 }} />,
};

const PRESET_RANGES = ['192.168.1.0/24', '192.168.0.0/24', '10.0.0.0/24', '172.16.0.0/24'];

const SCAN_STEPS = [
  'Initializing scanner...',
  'Sending ARP probes...',
  'Resolving hostnames...',
  'Identifying vendors...',
  'Probing open ports...',
  'Analyzing risk factors...',
  'Compiling results...',
];

export default function ScanNetwork() {
  const [ipRange, setIpRange] = useState('192.168.1.0/24');
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepLabel, setStepLabel] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [selectedDevice, setSelectedDevice] = useState(null);
  const showSnack = useSnackbar();

  const handleScan = async () => {
    if (!ipRange.trim()) { setError('Please enter an IP range.'); return; }
    if (!/^\d+\.\d+\.\d+\.\d+\/\d+$/.test(ipRange.trim())) {
      setError('Invalid CIDR format. Example: 192.168.1.0/24');
      return;
    }

    setError('');
    setResult(null);
    setScanning(true);
    setProgress(0);

    // Animate progress
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const pct = Math.min((step / SCAN_STEPS.length) * 90, 90);
      setProgress(pct);
      setStepLabel(SCAN_STEPS[Math.min(step - 1, SCAN_STEPS.length - 1)]);
    }, 200);

    try {
      const res = await scanNetwork(ipRange.trim());
      clearInterval(interval);
      setProgress(100);
      setStepLabel('Scan complete!');
      setResult(res.data);
      showSnack(`Found ${res.data.devices.length} devices on ${ipRange}`, 'success');
    } catch (err) {
      clearInterval(interval);
      setError('Scan failed. Make sure the backend is running.');
      showSnack('Scan failed — backend unreachable', 'error');
    } finally {
      setTimeout(() => { setScanning(false); setProgress(0); setStepLabel(''); }, 500);
    }
  };

  const getRiskColor = (score) => {
    if (score <= 30) return 'success.main';
    if (score <= 70) return 'warning.main';
    return 'error.main';
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <PageHeader
        title="Network Scanner"
        subtitle="Discover and analyze all devices on your network"
      />

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {/* Input card */}
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2,
              }}>
                SCAN CONFIGURATION
              </Typography>

              <TextField
                fullWidth
                label="IP Range (CIDR)"
                value={ipRange}
                onChange={(e) => setIpRange(e.target.value)}
                placeholder="192.168.1.0/24"
                size="small"
                sx={{ mb: 2 }}
                disabled={scanning}
                error={!!error}
                helperText={error}
              />

              <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"JetBrains Mono"', fontSize: '0.68rem', display: 'block', mb: 1 }}>
                Quick select:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2.5 }}>
                {PRESET_RANGES.map(r => (
                  <Chip
                    key={r} label={r} size="small" clickable
                    onClick={() => setIpRange(r)}
                    variant={ipRange === r ? 'filled' : 'outlined'}
                    color={ipRange === r ? 'primary' : 'default'}
                    sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.7rem', height: 22 }}
                  />
                ))}
              </Box>

              <Button
                fullWidth
                variant="contained"
                startIcon={<ScanIcon />}
                onClick={handleScan}
                disabled={scanning}
                size="large"
                sx={{ mb: scanning ? 2 : 0 }}
              >
                {scanning ? 'Scanning...' : 'Start Scan'}
              </Button>

              {scanning && (
                <>
                  <LinearProgress
                    variant="determinate"
                    value={progress}
                    sx={{
                      mb: 1,
                      height: 4,
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #00B2CC, #00E5FF)',
                        boxShadow: '0 0 10px #00E5FF88',
                      },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: 'primary.main', fontFamily: '"JetBrains Mono"', fontSize: '0.7rem' }}>
                    {stepLabel}
                  </Typography>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Summary */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 2.5, height: '100%' }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary', display: 'block', mb: 2,
              }}>
                SCAN SUMMARY
              </Typography>

              {scanning && (
                <Box>
                  {[...Array(4)].map((_, i) => (
                    <Skeleton key={i} variant="rectangular" height={36} sx={{ mb: 1, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
                  ))}
                </Box>
              )}

              {!scanning && !result && (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 160, gap: 1 }}>
                  <ScanIcon sx={{ fontSize: 40, color: 'rgba(0,229,255,0.2)' }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary', textAlign: 'center' }}>
                    Enter an IP range and start scanning to discover devices.
                  </Typography>
                </Box>
              )}

              {result && (
                <Grid container spacing={2}>
                  {[
                    { label: 'Total Devices', value: result.devices.length, color: '#00E5FF' },
                    { label: 'Online', value: result.devices.filter(d => d.status === 'online').length, color: '#00E676' },
                    { label: 'High Risk', value: result.devices.filter(d => d.riskScore > 70).length, color: '#FF1744' },
                    { label: 'Scan Time', value: new Date(result.scannedAt).toLocaleTimeString(), color: '#FFB300' },
                  ].map(s => (
                    <Grid item xs={6} key={s.label}>
                      <Box sx={{
                        p: 1.5, border: '1px solid rgba(0,229,255,0.12)',
                        borderRadius: 1, background: 'rgba(0,229,255,0.03)',
                      }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.12em' }}>
                          {s.label}
                        </Typography>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontWeight: 700, fontSize: '1.3rem', color: s.color, lineHeight: 1.2 }}>
                          {s.value}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Results table */}
      {result && (
        <Card>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ px: 2.5, py: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="caption" sx={{
                fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.65rem',
                letterSpacing: '0.15em', color: 'text.secondary',
              }}>
                DISCOVERED DEVICES — {result.devices.length} FOUND
              </Typography>
              <Chip
                label={result.ipRange}
                size="small"
                sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.7rem', color: 'primary.main', border: '1px solid rgba(0,229,255,0.3)', background: 'rgba(0,229,255,0.08)' }}
              />
            </Box>
            <Divider sx={{ borderColor: 'divider' }} />
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    {['IP Address', 'MAC Address', 'Hostname', 'Device Type', 'Vendor', 'Open Ports', 'Risk Score', 'Actions'].map(h => (
                      <TableCell key={h}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {result.devices.map((device) => (
                    <TableRow
                      key={device.id}
                      sx={{ '&:hover': { background: 'rgba(0,229,255,0.04)' }, cursor: 'pointer' }}
                    >
                      <TableCell>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.8rem', color: 'primary.main' }}>
                          {device.ip}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem', color: 'text.secondary' }}>
                          {device.mac}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem' }}>
                          {device.hostname}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                          <Box sx={{ color: 'text.secondary' }}>{DEVICE_ICONS[device.deviceType] || <ComputerIcon sx={{ fontSize: 18 }} />}</Box>
                          <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem' }}>{device.deviceType}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.75rem', color: 'text.secondary' }}>
                          {device.vendor}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.4 }}>
                          {device.openPorts.slice(0, 3).map(p => (
                            <Chip key={p} label={p} size="small" sx={{
                              height: 16, fontSize: '0.6rem', fontFamily: '"JetBrains Mono"',
                              background: 'rgba(0,229,255,0.08)', color: 'primary.main',
                            }} />
                          ))}
                          {device.openPorts.length > 3 && (
                            <Chip label={`+${device.openPorts.length - 3}`} size="small" sx={{ height: 16, fontSize: '0.6rem', fontFamily: '"JetBrains Mono"', color: 'text.secondary' }} />
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.8rem', fontWeight: 700, color: getRiskColor(device.riskScore), minWidth: 28 }}>
                            {device.riskScore}
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={device.riskScore}
                            sx={{
                              width: 48, height: 4, borderRadius: 1,
                              backgroundColor: 'rgba(255,255,255,0.06)',
                              '& .MuiLinearProgress-bar': {
                                background: device.riskScore <= 30 ? '#00E676' : device.riskScore <= 70 ? '#FFB300' : '#FF1744',
                              },
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          startIcon={<InfoIcon />}
                          onClick={() => setSelectedDevice(device)}
                          sx={{ fontSize: '0.65rem', fontFamily: '"Syne"', color: 'primary.main' }}
                        >
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* Device detail dialog */}
      <Dialog
        open={!!selectedDevice}
        onClose={() => setSelectedDevice(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { background: '#0A1628', border: '1px solid rgba(0,229,255,0.2)' } }}
      >
        {selectedDevice && (
          <>
            <DialogTitle sx={{ fontFamily: '"Syne"', fontWeight: 800, color: 'primary.main', pb: 1 }}>
              {selectedDevice.deviceType} — {selectedDevice.ip}
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: 'divider' }}>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                {[
                  ['IP Address', selectedDevice.ip],
                  ['MAC Address', selectedDevice.mac],
                  ['Hostname', selectedDevice.hostname],
                  ['Vendor', selectedDevice.vendor],
                ].map(([k, v]) => (
                  <Grid item xs={6} key={k}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.12em', display: 'block' }}>
                      {k}
                    </Typography>
                    <Typography sx={{ fontFamily: '"JetBrains Mono"', fontSize: '0.8rem' }}>{v}</Typography>
                  </Grid>
                ))}
              </Grid>

              <Divider sx={{ borderColor: 'divider', my: 1.5 }} />
              <RiskGauge score={selectedDevice.riskScore} size="large" />

              {selectedDevice.riskFactors.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.12em', display: 'block', mb: 1 }}>
                    RISK FACTORS
                  </Typography>
                  {selectedDevice.riskFactors.map((f, i) => (
                    <Alert key={i} severity="warning" sx={{ mb: 0.75, py: 0.25, fontSize: '0.75rem' }}>{f}</Alert>
                  ))}
                </Box>
              )}

              <Box sx={{ mt: 2 }}>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"Syne"', fontWeight: 700, fontSize: '0.6rem', letterSpacing: '0.12em', display: 'block', mb: 1 }}>
                  OPEN PORTS
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                  {selectedDevice.openPorts.map(p => (
                    <Chip key={p} label={`TCP/${p}`} size="small" sx={{
                      fontFamily: '"JetBrains Mono"', fontSize: '0.72rem',
                      background: 'rgba(0,229,255,0.08)', color: 'primary.main',
                      border: '1px solid rgba(0,229,255,0.2)',
                    }} />
                  ))}
                </Box>
              </Box>
            </DialogContent>
            <DialogActions sx={{ px: 2.5 }}>
              <Button onClick={() => setSelectedDevice(null)} sx={{ fontFamily: '"Syne"', color: 'text.secondary' }}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}
