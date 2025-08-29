# Heroku Deployment Guide

## Logo Solution - Local File (No More CORS Issues!)

The logo issue has been completely resolved by using a local logo file (`edre_logo_01.png`) that gets deployed with your app.

**Benefits:**
- ✅ **No CORS issues** - Logo is served from the same domain
- ✅ **No environment variables needed** - Logo is built into the app
- ✅ **Reliable** - No external dependencies that could fail
- ✅ **Fast** - Logo loads directly from your server

## Setup Instructions

### Step 1: Set Environment Variables in Heroku

1. Go to your Heroku dashboard
2. Select your app
3. Go to **Settings** → **Config Vars**
4. Click **Reveal Config Vars**
5. Add these variables:

```bash
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"home"}]
REACT_APP_BASE_RETOOL_URL=https://everydoorrealestate.retool.com/embedded/public/65b30faa-d4ec-491a-b541-467dbeddea88/
REACT_APP_FUB_API_KEY=your_actual_fub_api_key_here
REACT_APP_PRIMARY_COLOR=#B99D7A
REACT_APP_SECONDARY_COLOR=#080808
REACT_APP_BACKGROUND_COLOR=#FFFFFF
```

### Step 2: Important Notes

- **Logo**: Automatically included - no configuration needed!
- **JSON Format**: Use the exact format above - no quotes around the entire JSON
- **URL Format**: The form URL should be relative (like "home") or full path
- **No Escaping**: Don't escape quotes in the JSON
- **FUB API Key**: Required for agent dropdown functionality

### Step 3: Redeploy

After setting the config vars, Heroku will automatically redeploy.

## FUB API Configuration

### Getting Your API Key

1. Log into Follow Up Boss
2. Go to **Admin** → **API**
3. Copy your API key
4. Set it as `REACT_APP_FUB_API_KEY` in Heroku

### What the API Key Enables

- **Agent Dropdown**: Populated with all agents from your FUB system
- **Real-time Data**: Fetches current agent list on each page load
- **Role Detection**: Identifies team leaders and agents
- **Secure Authentication**: Uses Basic Auth as per FUB documentation

## Troubleshooting JSON Parsing

### Common Issues:

1. **Double Escaping**: If you see `\"` in the console, the JSON is being double-escaped
2. **Wrong Format**: Make sure the JSON is valid without outer quotes
3. **Special Characters**: Avoid special characters in form names

### Correct Format Examples:

```bash
# ✅ CORRECT - Single JSON array, no outer quotes
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"home"}]

# ✅ CORRECT - Multiple forms
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"home"},{"formName":"Listing Form","url":"listing"}]

# ❌ WRONG - Outer quotes around JSON
REACT_APP_ITEMS="[{\"formName\":\"Appointment Set Form\",\"url\":\"home\"}]"

# ❌ WRONG - Escaped quotes
REACT_APP_ITEMS=[{\"formName\":\"Appointment Set Form\",\"url\":\"home\"}]
```

## How the Logo Works Now

1. **Local Development**: Logo loads from `public/edre_logo_01.png`
2. **Build Process**: Logo gets bundled with your React app
3. **Heroku Deployment**: Logo becomes part of your deployed app
4. **Production**: Logo loads from `https://your-app.herokuapp.com/edre_logo_01.png`

## Troubleshooting

### Check Heroku Logs

```bash
heroku logs --tail
```

### Verify Environment Variables

The app logs environment variables to the console. Check your browser's developer console to see what's being loaded.

### Debug Information

The app now displays debug information showing:
- Number of forms loaded
- FUB ID status
- Base URL configuration

### Common Issues

1. **Forms Not Loading**: `REACT_APP_ITEMS` JSON parsing error
2. **Buttons Not Working**: `REACT_APP_BASE_RETOOL_URL` not set
3. **Logo Issues**: Should be resolved with local file approach
4. **Agent Dropdown Empty**: `REACT_APP_FUB_API_KEY` not set or invalid

## Testing Locally

Create a `.env.local` file for local testing:

```bash
REACT_APP_ITEMS=[{"formName":"Test Form","url":"home"}]
REACT_APP_BASE_RETOOL_URL=https://everydoorrealestate.retool.com/embedded/public/65b30faa-d4ec-491a-b541-467dbeddea88/
REACT_APP_FUB_API_KEY=your_test_api_key_here
```

## Production Checklist

- [ ] All environment variables set in Heroku
- [ ] Logo file is committed to repository (✅ Already done)
- [ ] Retool URLs are correct
- [ ] FUB API key is configured
- [ ] App builds successfully
- [ ] Logo displays correctly (✅ Should work automatically)
- [ ] Agent dropdown populates
- [ ] Forms open in new tabs
- [ ] Colors are applied correctly
