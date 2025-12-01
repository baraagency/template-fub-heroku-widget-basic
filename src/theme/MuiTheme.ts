import { createTheme, type ThemeOptions } from '@mui/material'

// Default neutral colors - customize via environment variables
const DEFAULT_COLORS = {
  primary: process.env.REACT_APP_PRIMARY_COLOR || '#1976d2',
  secondary: process.env.REACT_APP_SECONDARY_COLOR || '#424242',
  background: process.env.REACT_APP_BACKGROUND_COLOR || '#ffffff',
}

const themeOptions: ThemeOptions = {
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true,
      },
    },
  },
  palette: {
    mode: 'light',
    primary: {
      main: DEFAULT_COLORS.primary,
    },
    secondary: {
      main: DEFAULT_COLORS.secondary,
    },
    background: {
      default: DEFAULT_COLORS.background,
      paper: DEFAULT_COLORS.background,
    },
  },
}

const theme = createTheme(themeOptions)

export default theme
