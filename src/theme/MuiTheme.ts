import { PaletteMode, createTheme, type ThemeOptions } from '@mui/material'
import { getColorFromEnv } from './palette/colors'

const getDesignTokens = (mode: PaletteMode): ThemeOptions => {
  return {
    components: {
      MuiButtonBase: {
        defaultProps: {
          disableRipple: true, // No more ripple, on the whole application 💣!
        },
      },
    },
    palette: {
      mode,
      primary: {
        main: getColorFromEnv('primary'),
      },
      secondary: {
        main: getColorFromEnv('secondary'),
      },
      background: {
        default: getColorFromEnv('background'),
        paper: getColorFromEnv('background'),
      },
    },
    typography: {
      fontFamily: `"Cinzel"`,
    },
  }
}

const theme = createTheme(getDesignTokens('light'), {})

export default theme
