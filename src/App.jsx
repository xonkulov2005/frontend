import React, { useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import {
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, IconButton,
  Chip, Divider, useMediaQuery, Tooltip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  NetworkCheck as ScanIcon,
  Security as SecurityIcon,
  Assessment as ReportIcon,
  Menu as MenuIcon,
  Shield as ShieldIcon,
  Close as CloseIcon,
  Circle as CircleIcon,
} from '@mui/icons-material';
import { useTheme } from '@mui/material/styles';

import Dashboard from './pages/Dashboard';
import ScanNetwork from './pages/ScanNetwork';
import SecurityAnalyzer from './pages/SecurityAnalyzer';
import Reports from './pages/Reports';
import SnackbarProvider from './components/SnackbarProvider';

const DRAWER_WIDTH = 240;

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/', icon: <DashboardIcon /> },
  { label: 'Scan Network', path: '/scan', icon: <ScanIcon /> },
  { label: 'Security Analyzer', path: '/analyzer', icon: <SecurityIcon /> },
  { label: 'Reports', path: '/reports', icon: <ReportIcon /> },
];

export default function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (path) => {
    navigate(path);
    if (isMobile) setMobileOpen(false);
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box sx={{
          width: 36, height: 36, borderRadius: 1,
          background: 'linear-gradient(135deg, #00E5FF22, #00E5FF44)',
          border: '1px solid #00E5FF66',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <ShieldIcon sx={{ fontSize: 20, color: 'primary.main' }} />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontSize: '1rem', fontFamily: '"Syne", sans-serif', fontWeight: 800, color: 'primary.main', lineHeight: 1 }}>
            NetGuard
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.15em' }}>
            SECURITY PLATFORM
          </Typography>
        </Box>
        {isMobile && (
          <IconButton size="small" onClick={() => setMobileOpen(false)} sx={{ ml: 'auto', color: 'text.secondary' }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Box>

      <Divider sx={{ borderColor: 'divider', mx: 2 }} />

      {/* Status indicator */}
      <Box sx={{ px: 2.5, py: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CircleIcon sx={{ fontSize: 8, color: 'success.main', animation: 'pulse 2s infinite' }} />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.68rem', letterSpacing: '0.1em' }}>
            SYSTEM ONLINE
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'divider', mx: 2, mb: 1 }} />

      {/* Nav */}
      <List sx={{ flex: 1, px: 0 }}>
        {NAV_ITEMS.map((item) => {
          const selected = location.pathname === item.path;
          return (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                selected={selected}
                onClick={() => handleNavClick(item.path)}
                sx={{ mx: 1, my: 0.25, borderRadius: 1 }}
              >
                <ListItemIcon sx={{
                  minWidth: 36,
                  color: selected ? 'primary.main' : 'text.secondary',
                  '& .MuiSvgIcon-root': { fontSize: 18 },
                }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.82rem',
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: selected ? 700 : 500,
                    color: selected ? 'primary.main' : 'text.secondary',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: 'divider', mx: 2 }} />
      <Box sx={{ p: 2.5 }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', letterSpacing: '0.08em' }}>
          v1.0.0 · Simulation Mode
        </Typography>
      </Box>
    </Box>
  );

  return (
    <SnackbarProvider>
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {/* AppBar */}
        <AppBar position="fixed" sx={{ zIndex: (t) => t.zIndex.drawer + 1 }}>
          <Toolbar variant="dense" sx={{ minHeight: 56 }}>
            {isMobile && (
              <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 1, color: 'primary.main' }}>
                <MenuIcon />
              </IconButton>
            )}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <ShieldIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="h6" sx={{
                fontFamily: '"Syne", sans-serif', fontWeight: 800,
                fontSize: '0.95rem', letterSpacing: '0.05em', color: 'primary.main',
              }}>
                NetGuard
              </Typography>
            </Box>
            <Chip
              label="SIMULATION MODE"
              size="small"
              sx={{
                ml: 2, height: 20, fontSize: '0.6rem', letterSpacing: '0.12em',
                fontFamily: '"JetBrains Mono"', fontWeight: 700,
                background: 'rgba(255, 179, 0, 0.15)', color: 'warning.main',
                border: '1px solid rgba(255, 179, 0, 0.3)',
              }}
            />
            <Box sx={{ flexGrow: 1 }} />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontFamily: '"JetBrains Mono"', fontSize: '0.7rem' }}>
              {new Date().toLocaleString()}
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Sidebar - desktop */}
        {!isMobile && (
          <Drawer
            variant="permanent"
            sx={{
              width: DRAWER_WIDTH,
              flexShrink: 0,
              '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box', mt: '56px' },
            }}
          >
            {drawerContent}
          </Drawer>
        )}

        {/* Sidebar - mobile */}
        {isMobile && (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH } }}
          >
            {drawerContent}
          </Drawer>
        )}

        {/* Main content */}
        <Box component="main" sx={{
          flexGrow: 1,
          mt: '56px',
          ml: { md: 0 },
          minHeight: 'calc(100vh - 56px)',
          background: 'transparent',
          overflow: 'hidden',
        }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scan" element={<ScanNetwork />} />
            <Route path="/analyzer" element={<SecurityAnalyzer />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </Box>
      </Box>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes scanLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glowPulse {
          0%, 100% { box-shadow: 0 0 10px rgba(0, 229, 255, 0.2); }
          50% { box-shadow: 0 0 25px rgba(0, 229, 255, 0.5); }
        }
      `}</style>
    </SnackbarProvider>
  );
}
