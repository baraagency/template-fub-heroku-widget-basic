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
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"/b6a3ed83-7713-40f2-ade9-71028fdfe9e8"},{"formName":"Listing Form","url":"/aa35da4b-4948-46ba-a7e2-54d722a2ec89"}]
REACT_APP_BASE_RETOOL_URL=https://everydoorrealestate.retool.com/app/
REACT_APP_PRIMARY_COLOR=#B99D7A
REACT_APP_SECONDARY_COLOR=#080808
REACT_APP_BACKGROUND_COLOR=#FFFFFF
```

### Step 2: Important Notes

- **Logo**: Automatically included - no configuration needed!
- **No Quotes**: Don't wrap the JSON in quotes in Heroku
- **Image Format**: Logo is already in the correct format (PNG)

### Step 3: Redeploy

After setting the config vars, Heroku will automatically redeploy.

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

### Common Issues

1. **Forms Not Loading**: `REACT_APP_ITEMS` not set
2. **Buttons Not Working**: `REACT_APP_BASE_RETOOL_URL` not set
3. **Logo Issues**: Should be resolved with local file approach

## Testing Locally

Create a `.env.local` file for local testing:

```bash
REACT_APP_ITEMS=[{"formName":"Test Form","url":"/test"}]
REACT_APP_BASE_RETOOL_URL=https://everydoorrealestate.retool.com/app/
```

## Production Checklist

- [ ] All environment variables set in Heroku
- [ ] Logo file is committed to repository (✅ Already done)
- [ ] Retool URLs are correct
- [ ] App builds successfully
- [ ] Logo displays correctly (✅ Should work automatically)
- [ ] Forms open in new tabs
- [ ] Colors are applied correctly
