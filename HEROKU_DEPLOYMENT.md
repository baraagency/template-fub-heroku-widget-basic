# Heroku Deployment Guide

## Quick Fix for Logo Issue

The logo is missing because the `REACT_APP_IMAGE_URL` environment variable is not set in Heroku.

### Step 1: Set Environment Variables in Heroku

1. Go to your Heroku dashboard
2. Select your app
3. Go to **Settings** → **Config Vars**
4. Click **Reveal Config Vars**
5. Add these variables:

```bash
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"/b6a3ed83-7713-40f2-ade9-71028fdfe9e8"},{"formName":"Listing Form","url":"/aa35da4b-4948-46ba-a7e2-54d722a2ec89"}]
REACT_APP_IMAGE_URL=https://your-actual-logo-url.com/logo.jpg
REACT_APP_BASE_RETOOL_URL=https://your-actual-retool-url.com/app/
REACT_APP_PRIMARY_COLOR=#B99D7A
REACT_APP_SECONDARY_COLOR=#080808
REACT_APP_BACKGROUND_COLOR=#FFFFFF
```

### Step 2: Important Notes

- **REACT_APP_IMAGE_URL**: Must be a publicly accessible URL (not local file)
- **Image Format**: Use JPG, PNG, or SVG formats
- **HTTPS**: Use HTTPS URLs for production
- **No Quotes**: Don't wrap the JSON in quotes in Heroku

### Step 3: Redeploy

After setting the config vars, Heroku will automatically redeploy.

## Troubleshooting

### Check Heroku Logs

```bash
heroku logs --tail
```

### Verify Environment Variables

The app now logs environment variables to the console. Check your browser's developer console to see what's being loaded.

### Common Issues

1. **Logo Missing**: `REACT_APP_IMAGE_URL` not set
2. **Forms Not Loading**: `REACT_APP_ITEMS` not set
3. **Buttons Not Working**: `REACT_APP_BASE_RETOOL_URL` not set

## Testing Locally

Create a `.env.local` file for local testing:

```bash
REACT_APP_ITEMS=[{"formName":"Test Form","url":"/test"}]
REACT_APP_IMAGE_URL=https://example.com/test-logo.jpg
REACT_APP_BASE_RETOOL_URL=https://example.com/app/
```

## Production Checklist

- [ ] All environment variables set in Heroku
- [ ] Logo URL is publicly accessible
- [ ] Retool URLs are correct
- [ ] App builds successfully
- [ ] Logo displays correctly
- [ ] Forms open in new tabs
- [ ] Colors are applied correctly
