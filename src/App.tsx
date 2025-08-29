import './App.css'
import { Button, Stack } from '@mui/material'
import laughtonImg from './images/LaughtonTeamLogo.jpg'
import useFUBVerification from './hooks/useFUBVerification'

type ItemModel = {
  formName: string
  url: string
}

function App() {
  // Parse the items with better error handling
  let json: ItemModel[] = []
  try {
    const itemsString = process.env.REACT_APP_ITEMS
    console.log('Raw REACT_APP_ITEMS:', itemsString)
    
    if (itemsString) {
      json = JSON.parse(itemsString) as ItemModel[]
      console.log('Parsed items:', json)
    } else {
      console.error('REACT_APP_ITEMS is not set')
    }
  } catch (error) {
    console.error('Failed to parse REACT_APP_ITEMS:', error)
    console.error('Raw value:', process.env.REACT_APP_ITEMS)
    
    // Fallback to empty array if parsing fails
    json = []
  }
  
  // Use local logo file directly - no more CORS issues!
  const logoUrl = '/edre_logo_01.png'
  
  const fubContext = useFUBVerification()
  
  // Debug logging for production troubleshooting
  console.log('Environment variables:', {
    REACT_APP_ITEMS: process.env.REACT_APP_ITEMS,
    REACT_APP_BASE_RETOOL_URL: process.env.REACT_APP_BASE_RETOOL_URL,
  })
  console.log('fubContext', fubContext)

  const id = fubContext?.person?.id

  const handleButtonClick = (url: string) => {
    if (id) {
      window.open(
        `${process.env.REACT_APP_BASE_RETOOL_URL}${url}#clientId=${id}`,
        '_blank'
      )
    }
  }

  return (
    <Stack spacing={1}>
      <Stack sx={{ p: 2 }}>
        <img
          style={{
            maxWidth: '100%',
            maxHeight: 'fill-available',
          }}
          src={logoUrl}
          alt="Every Door Real Estate Logo"
          onError={(e) => {
            console.error('Failed to load logo:', logoUrl)
            console.error('Logo error:', e)
          }}
        />
      </Stack>
      
      {/* Debug info */}
      <div style={{ padding: '10px', fontSize: '12px', color: '#666' }}>
        <p>Debug Info:</p>
        <p>Items count: {json.length}</p>
        <p>FUB ID: {id || 'Not set'}</p>
        <p>Base URL: {process.env.REACT_APP_BASE_RETOOL_URL}</p>
      </div>
      
      {json.length > 0 ? (
        json.map((item, index) => (
          <Button
            disabled={!id}
            key={index}
            onClick={() => handleButtonClick(item.url)}
            variant="contained"
          >
            {item.formName}
          </Button>
        ))
      ) : (
        <div style={{ 
          padding: '20px', 
          textAlign: 'center', 
          color: '#666',
          border: '2px dashed #ccc',
          borderRadius: '8px'
        }}>
          <p>No forms configured</p>
          <p style={{ fontSize: '12px' }}>
            Check REACT_APP_ITEMS environment variable
          </p>
        </div>
      )}
    </Stack>
  )
}

export default App

/*

import { ReactNode } from 'react'
import { Stack, SxProps, useTheme } from '@mui/material'

import LoginPageContent from './LoginPageContent'
import LoginPageFooter from './LoginPageFooter'
import LoginPageHeader from './LoginPageHeader'
import {
  BACKGROUND_IMAGE,
  DARK_BACKGROUND_IMAGE_1,
} from '../../../theme/backgroundImages'

type LoginPageProps = {
  children: ReactNode
  contentSx?: SxProps
  sx?: SxProps
}

const LoginPage = ({ children, contentSx, sx = {} }: LoginPageProps) => {
  const theme = useTheme()
  const darkMode = theme.palette.mode === 'dark'

  const backgroundImage = darkMode
    ? `url(${DARK_BACKGROUND_IMAGE_1})`
    : `url(${BACKGROUND_IMAGE})`

  return (
    <Stack
      //className="background"

      sx={{
        backgroundImage,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        height: '100vh',
        overflow: 'auto',
        width: 1,
        ...sx,
        //py: 2,
      }}
    >
      <LoginPageHeader />
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          //width: '100%',
          //maxWidth: { xs: '100vw', sm: 600, md: contentMaxWidth },
          //marginX: 'auto',
          flex: 1,
        }}
      >
        <LoginPageContent sx={contentSx}>{children}</LoginPageContent>
      </Stack>
      <LoginPageFooter />
    </Stack>
  )
}

export default LoginPage


*/
