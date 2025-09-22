import './App.css'
import { Button, Stack, FormControl, InputLabel, Select, MenuItem, Alert, CircularProgress } from '@mui/material'
import laughtonImg from './images/LaughtonTeamLogo.jpg'
import useFUBVerification from './hooks/useFUBVerification'
import useAgents from './hooks/useAgents'

type ItemModel = {
  formName: string
  url: string
}

function App() {
  // Parse the items with better error handling
  let json: ItemModel[] = []
  try {
    const itemsString = process.env.REACT_APP_ITEMS
    console.log('REACT_APP_ITEMS raw string:', itemsString)
    if (itemsString) {
      json = JSON.parse(itemsString) as ItemModel[]
      console.log('Parsed JSON items:', json)
      console.log('Number of items:', json.length)
    }
  } catch (error) {
    console.error('Failed to parse REACT_APP_ITEMS:', error)
    json = []
  }
  
  // Use local logo file directly - no more CORS issues!
  const logoUrl = '/edre_logo_01.png'
  
  const fubContext = useFUBVerification()
  const id = fubContext?.person?.id
  
  // Pass the person ID to useAgents so it can set the default agent based on assigned user
  const { agents, selectedAgent, loading: agentsLoading, error: agentsError, handleAgentChange } = useAgents(id)

  const handleButtonClick = (url: string) => {
    if (id && selectedAgent) {
      const hashParams = `#agentId=${selectedAgent.id}&clientId=${id}`
      const fullUrl = `${process.env.REACT_APP_BASE_RETOOL_URL}${url}${hashParams}`
      
      console.log('Opening form with params:', {
        agentId: selectedAgent.id,
        clientId: id,
        fullUrl
      })
      
      window.open(fullUrl, '_blank')
    }
  }

  return (
    <Stack spacing={2}>
      <Stack sx={{ p: 2 }}>
        {/* Logo with dark background */}
        <div style={{
          backgroundColor: '#080808',
          padding: '20px',
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <img
            style={{
              maxWidth: '100%',
              maxHeight: '200px',
            }}
            src={logoUrl}
            alt="Every Door Real Estate Logo"
            onError={(e) => {
              console.error('Failed to load logo:', logoUrl)
              console.error('Logo error:', e)
            }}
          />
        </div>
      </Stack>

      {/* Agent Selection */}
      <Stack sx={{ px: 2 }}>
        <FormControl fullWidth>
          <InputLabel id="agent-select-label">Select Agent</InputLabel>
          <Select
            labelId="agent-select-label"
            id="agent-select"
            value={selectedAgent?.id || ''}
            label="Select Agent"
            onChange={(e) => handleAgentChange(e.target.value as number)}
            disabled={agentsLoading}
          >
            {agentsLoading ? (
              <MenuItem disabled>
                <CircularProgress size={20} sx={{ mr: 1 }} />
                Loading agents...
              </MenuItem>
            ) : agents.length > 0 ? (
              agents.map((agent) => (
                <MenuItem key={agent.id} value={agent.id}>
                  {agent.firstName} {agent.lastName}
                  {agent.teamLeaderOf && agent.teamLeaderOf.length > 0 && ' (Team Leader)'}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>No agents available</MenuItem>
            )}
          </Select>
        </FormControl>

        {/* Error Display */}
        {agentsError && (
          <Alert severity="error" sx={{ mt: 1 }}>
            {agentsError}
          </Alert>
        )}
      </Stack>
      
      {/* Debug Information */}
      <Stack sx={{ px: 2 }}>
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#f5f5f5', 
          borderRadius: '4px',
          fontSize: '12px',
          color: '#666'
        }}>
          <strong>Debug Info:</strong> Forms loaded: {json.length} | FUB ID: {id || 'Not set'} | Base URL: {process.env.REACT_APP_BASE_RETOOL_URL || 'Not set'}
        </div>
      </Stack>

      {/* Forms */}
      {json.length > 0 ? (
        <Stack sx={{ px: 2, flexWrap: 'wrap', flexDirection: 'row', gap: 2 }}>
          {json.map((item, index) => (
            <Button
              disabled={!id || !selectedAgent}
              key={index}
              onClick={() => handleButtonClick(item.url)}
              variant="contained"
            >
              {item.formName}
            </Button>
          ))}
        </Stack>
      ) : (
        <div style={{ 
          padding: '20px', 
          textAlign: 'center', 
          color: '#666',
          border: '2px dashed #ccc',
          borderRadius: '8px',
          margin: '0 16px'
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
