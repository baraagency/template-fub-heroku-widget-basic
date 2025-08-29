import './App.css'
import { Button, Stack } from '@mui/material'
import laughtonImg from './images/LaughtonTeamLogo.jpg'
import useFUBVerification from './hooks/useFUBVerification'

type ItemModel = {
  formName: string
  url: string
}

/*const json = [
  {
    formName: 'Appointment Set Form',
    url: '/b6a3ed83-7713-40f2-ade9-71028fdfe9e8',
  },
  {
    formName: 'Listing Form',
    url: '/aa35da4b-4948-46ba-a7e2-54d722a2ec89',
  },
  {
    formName: 'Under Contract Form',
    url: '/50822167-ebee-406e-9f52-5930ca831d1d',
  },
] as ItemModel[]*/

function App() {
  const json = JSON.parse(
    process.env.REACT_APP_ITEMS as unknown as string
  ) as ItemModel[]
  const image = process.env.REACT_APP_IMAGE_URL as string
  const fubContext = useFUBVerification()
  
  // Debug logging for production troubleshooting
  console.log('Environment variables:', {
    REACT_APP_ITEMS: process.env.REACT_APP_ITEMS,
    REACT_APP_IMAGE_URL: process.env.REACT_APP_IMAGE_URL,
    REACT_APP_BASE_RETOOL_URL: process.env.REACT_APP_BASE_RETOOL_URL,
  })
  console.log('fubContext', fubContext)

  const id = fubContext?.person?.id

  // Function to get proxied image URL to avoid CORS issues
  const getProxiedImageUrl = (originalUrl: string) => {
    if (!originalUrl) return ''
    
    // If it's a Retool URL, use our proxy
    if (originalUrl.includes('retool.com')) {
      return `/proxy-image?url=${encodeURIComponent(originalUrl)}`
    }
    
    // Otherwise, use the original URL
    return originalUrl
  }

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
        {image ? (
          <img
            style={{
              maxWidth: '100%',
              maxHeight: 'fill-available',
            }}
            src={getProxiedImageUrl(image)}
            alt="Team Logo"
            onError={(e) => {
              console.error('Failed to load image:', image)
              console.error('Image error:', e)
            }}
          />
        ) : (
          <div style={{ 
            padding: '20px', 
            textAlign: 'center', 
            color: '#666',
            border: '2px dashed #ccc',
            borderRadius: '8px'
          }}>
            <p>Logo not configured</p>
            <p style={{ fontSize: '12px' }}>
              Set REACT_APP_IMAGE_URL in environment variables
            </p>
          </div>
        )}
      </Stack>
      {json.map((item, index) => (
        <Button
          disabled={!id}
          key={index}
          onClick={() => handleButtonClick(item.url)}
          variant="contained"
        >
          {item.formName}
        </Button>
      ))}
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
