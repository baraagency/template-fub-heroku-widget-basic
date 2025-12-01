import './App.css'
import { Box, Card, CardContent, Typography, Alert, Stack } from '@mui/material'
import useFUBVerification from './hooks/useFUBVerification'

function App() {
  const fubContext = useFUBVerification()

  return (
    <Box sx={{ p: 3, maxWidth: 600, mx: 'auto' }}>
      <Stack spacing={3}>
        <Typography variant="h4" component="h1" gutterBottom>
          FUB App Template
        </Typography>

        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              FUB Context
            </Typography>
            
            {fubContext ? (
              <Stack spacing={1}>
                <Typography variant="body2">
                  <strong>Account ID:</strong> {fubContext.account.id}
                </Typography>
                <Typography variant="body2">
                  <strong>Account Domain:</strong> {fubContext.account.domain}
                </Typography>
                <Typography variant="body2">
                  <strong>Person ID:</strong> {fubContext.person.id}
                </Typography>
                <Typography variant="body2">
                  <strong>Owner:</strong> {fubContext.account.owner.name} ({fubContext.account.owner.email})
                </Typography>
              </Stack>
            ) : (
              <Alert severity="info">
                No FUB context detected. This app should be embedded in FollowUpBoss.
              </Alert>
            )}
          </CardContent>
        </Card>

        <Alert severity="success">
          Your FUB + Heroku app template is ready! Edit this file to build your app.
        </Alert>
      </Stack>
    </Box>
  )
}

export default App
