import { PaletteMode, createTheme, type ThemeOptions } from '@mui/material'
import primary from './palette/colors/primary'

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
      primary: primary,
    },
    typography: {
      fontFamily: `"Cinzel"`,
    },
  }
}

const theme = createTheme(getDesignTokens('light'), {})

export default theme
