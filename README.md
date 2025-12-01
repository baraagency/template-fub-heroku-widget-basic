# FUB + Heroku App Template

A React TypeScript template for building apps that run on Heroku and integrate with FollowUpBoss CRM as embedded applications.

## Features

- **FUB Integration**: Parses FUB context (account, person data) from URL parameters
- **FUB API Service**: Ready-to-use utility for calling FollowUpBoss API
- **Heroku-Ready**: Express server configured for Heroku deployment
- **Material-UI**: Pre-configured MUI theme with customizable colors
- **TypeScript**: Full TypeScript support

## Quick Start

### 1. Install Dependencies

```bash
yarn install
```

### 2. Configure Environment

Copy `env.example` to `.env` and update:

```bash
cp env.example .env
```

Required variables:
- `REACT_APP_FUB_API_KEY` - Your FollowUpBoss API key

### 3. Run Locally

```bash
yarn dev
```

Opens at [http://localhost:3000](http://localhost:3000)

## Deployment to Heroku

### Create Heroku App

```bash
heroku create your-app-name
```

### Set Environment Variables

```bash
heroku config:set REACT_APP_FUB_API_KEY=your_api_key
```

### Deploy

```bash
git push heroku main
```

The app builds automatically via `heroku-postbuild` script.

## Adding to FollowUpBoss

1. Go to **Admin > Integrations > Embedded Apps** in FUB
2. Click **Add Embedded App**
3. Enter your Heroku app URL
4. Choose where to display the app (Person sidebar, etc.)

When embedded, the app receives a `context` query parameter containing:
- Account ID and domain
- Person ID (when viewing a contact)
- Owner information

## Project Structure

```
├── server.js              # Express server for Heroku
├── Procfile               # Heroku process configuration
├── public/
│   └── index.html         # Includes FUB embedded apps SDK
└── src/
    ├── App.tsx            # Main app component
    ├── index.tsx          # React entry point
    ├── hooks/
    │   └── useFUBVerification.ts  # Hook to parse FUB context
    ├── models/
    │   └── Context.ts     # FUB context TypeScript types
    ├── services/
    │   └── fubApi.ts      # FUB API utility methods
    └── theme/
        └── MuiTheme.ts    # Material-UI theme config
```

## Using FUB Context

```tsx
import useFUBVerification from './hooks/useFUBVerification'

function MyComponent() {
  const fubContext = useFUBVerification()
  
  if (!fubContext) {
    return <div>Loading...</div>
  }
  
  return (
    <div>
      <p>Account: {fubContext.account.domain}</p>
      <p>Person ID: {fubContext.person.id}</p>
    </div>
  )
}
```

## Using FUB API

```tsx
import fubApi from './services/fubApi'

// Fetch a person by ID
const person = await fubApi.fetchPerson(personId)

// Fetch all users
const users = await fubApi.fetchAllUsers()

// Fetch agents (users sorted alphabetically)
const agents = await fubApi.fetchAgents()
```

## Customizing Theme

Set these environment variables to customize colors:

```bash
REACT_APP_PRIMARY_COLOR=#1976d2
REACT_APP_SECONDARY_COLOR=#424242
REACT_APP_BACKGROUND_COLOR=#ffffff
```

## Scripts

| Command | Description |
|---------|-------------|
| `yarn dev` | Start development server (port 3000) |
| `yarn build` | Build for production |
| `yarn start` | Run production server (port 8080) |
| `yarn test` | Run tests |

## License

MIT
