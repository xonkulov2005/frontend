import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#00E5FF',
      light: '#6EFFFF',
      dark: '#00B2CC',
      contrastText: '#000',
    },
    secondary: {
      main: '#FF1744',
      light: '#FF616F',
      dark: '#C4001D',
    },
    warning: {
      main: '#FFB300',
      light: '#FFE54C',
      dark: '#C68400',
    },
    success: {
      main: '#00E676',
      light: '#66FFA6',
      dark: '#00B248',
    },
    error: {
      main: '#FF1744',
    },
    background: {
      default: '#050A0F',
      paper: '#0A1628',
    },
    text: {
      primary: '#E8F4F8',
      secondary: '#7BA7BC',
    },
    divider: 'rgba(0, 229, 255, 0.12)',
  },
  typography: {
    fontFamily: '"Syne", sans-serif',
    h1: { fontWeight: 800, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    body1: { fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' },
    body2: { fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' },
    caption: { fontFamily: '"JetBrains Mono", monospace' },
    button: { fontFamily: '"Syne", sans-serif', fontWeight: 700, letterSpacing: '0.05em' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(0, 229, 255, 0.04) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(255, 23, 68, 0.03) 0%, transparent 50%)
          `,
          backgroundAttachment: 'fixed',
          scrollbarWidth: 'thin',
          scrollbarColor: '#00E5FF22 #0A1628',
          '&::-webkit-scrollbar': { width: 6 },
          '&::-webkit-scrollbar-track': { background: '#0A1628' },
          '&::-webkit-scrollbar-thumb': { background: '#00E5FF33', borderRadius: 3 },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(5, 10, 15, 0.92)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 229, 255, 0.15)',
          boxShadow: '0 0 40px rgba(0, 229, 255, 0.05)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: '#080F1C',
          borderRight: '1px solid rgba(0, 229, 255, 0.1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #0A1628 0%, #0D1F38 100%)',
          border: '1px solid rgba(0, 229, 255, 0.12)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(0, 229, 255, 0.08)',
          transition: 'border-color 0.2s, box-shadow 0.2s',
          '&:hover': {
            borderColor: 'rgba(0, 229, 255, 0.25)',
            boxShadow: '0 8px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(0, 229, 255, 0.05)',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 4, textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.1em' },
        containedPrimary: {
          background: 'linear-gradient(135deg, #00E5FF 0%, #00B2CC 100%)',
          color: '#000',
          '&:hover': { background: 'linear-gradient(135deg, #6EFFFF 0%, #00E5FF 100%)' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            fontFamily: '"JetBrains Mono", monospace',
            '& fieldset': { borderColor: 'rgba(0, 229, 255, 0.2)' },
            '&:hover fieldset': { borderColor: 'rgba(0, 229, 255, 0.4)' },
            '&.Mui-focused fieldset': { borderColor: '#00E5FF' },
          },
          '& .MuiInputLabel-root': { fontFamily: '"Syne", sans-serif', fontWeight: 600 },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontFamily: '"JetBrains Mono", monospace', fontWeight: 500 },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 2, backgroundColor: 'rgba(0, 229, 255, 0.1)' },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontFamily: '"Syne", sans-serif',
          fontWeight: 700,
          color: '#00E5FF',
          fontSize: '0.75rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          borderBottom: '1px solid rgba(0, 229, 255, 0.2)',
        },
        body: {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '0.8rem',
          borderBottom: '1px solid rgba(0, 229, 255, 0.06)',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { fontFamily: '"JetBrains Mono", monospace', fontSize: '0.82rem' },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          margin: '2px 8px',
          '&.Mui-selected': {
            background: 'rgba(0, 229, 255, 0.1)',
            borderLeft: '3px solid #00E5FF',
            '&:hover': { background: 'rgba(0, 229, 255, 0.15)' },
          },
          '&:hover': { background: 'rgba(0, 229, 255, 0.06)' },
        },
      },
    },
  },
});

export default theme;
