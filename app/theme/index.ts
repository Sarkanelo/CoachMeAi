export const theme = {
  colors: {
    primary: '#000000',
    secondary: '#FFFFFF',
    accent: '#FF3B30',
    accentCool: '#CCFF00',
    background: '#F2F2F2',
    surface: '#E6E6E6',
    textPrimary: '#000000',
    textSecondary: '#595959',
    grey: '#8C8C8C',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderWidth: 2,
  borderRadius: 0,
  shadow: {
    offset: { width: 4, height: 4 },
    color: '#000000',
  },
  typography: {
    heading: {
      fontFamily: 'Helvetica Neue',
      fontWeight: '900' as const,
      textTransform: 'uppercase' as const,
      letterSpacing: -1.5,
    },
    label: {
      fontFamily: 'Courier New',
      textTransform: 'uppercase' as const,
      fontSize: 12,
      letterSpacing: 1,
    },
  },
};
