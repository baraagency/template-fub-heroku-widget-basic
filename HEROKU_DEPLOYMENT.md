# Heroku Deployment Guide

## Quick Fix for Logo Issue

The logo is missing because of a **CORS (Cross-Origin Resource Sharing) issue**. Your logo is hosted on Retool, which blocks requests from your Heroku app.

## Solutions

### Solution 1: Use the Built-in Proxy (Recommended - Already Implemented)

The app now includes a proxy endpoint that fetches images from Retool and serves them to avoid CORS issues.

**How it works:**
- When you set `REACT_APP_IMAGE_URL` to a Retool URL, the app automatically routes it through `/proxy-image`
- The proxy fetches the image server-side and serves it with proper CORS headers
- No additional setup required!

### Solution 2: Host Logo Elsewhere (Alternative)

If you prefer to avoid the proxy, upload your logo to a CORS-friendly service:

- **Cloudinary** (free tier available)
- **AWS S3** with public access
- **GitHub** (raw file URLs)
- **Imgur** or similar image hosting

## Setup Instructions

### Step 1: Set Environment Variables in Heroku

1. Go to your Heroku dashboard
2. Select your app
3. Go to **Settings** → **Config Vars**
4. Click **Reveal Config Vars**
5. Add these variables:

```bash
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"/b6a3ed83-7713-40f2-ade9-71028fdfe9e8"},{"formName":"Listing Form","url":"/aa35da4b-4948-46ba-a7e2-54d722a2ec89"}]
REACT_APP_IMAGE_URL=https://everydoorrealestate.retool.com/api/file/7b2e684b-e855-47a6-80f6-31312a73a344
REACT_APP_BASE_RETOOL_URL=https://everydoorrealestate.retool.com/app/
REACT_APP_PRIMARY_COLOR=#B99D7A
REACT_APP_SECONDARY_COLOR=#080808
REACT_APP_BACKGROUND_COLOR=#FFFFFF
```

### Step 2: Important Notes

- **Logo URL**: Can now be a Retool URL (the proxy will handle CORS)
- **No Quotes**: Don't wrap the JSON in quotes in Heroku
- **Image Format**: Use JPG, PNG, or SVG

### Step 3: Redeploy

After setting the config vars, Heroku will automatically redeploy.

## How the Proxy Works

1. **Request**: Browser requests `/proxy-image?url=RETOOL_IMAGE_URL`
2. **Server Fetch**: Your Heroku server fetches the image from Retool
3. **CORS Headers**: Server adds proper CORS headers
4. **Response**: Image is served to the browser without CORS issues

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
4. **CORS Errors**: Should be resolved with the proxy

## Testing Locally

Create a `.env.local` file for local testing:

```bash
REACT_APP_ITEMS=[{"formName":"Test Form","url":"/test"}]
REACT_APP_IMAGE_URL=https://everydoorrealestate.retool.com/api/file/7b2e684b-e855-47a6-80f6-31312a73a344
REACT_APP_BASE_RETOOL_URL=https://everydoorrealestate.retool.com/app/
```

## Production Checklist

- [ ] All environment variables set in Heroku
- [ ] Logo URL is set (Retool URLs now work with proxy)
- [ ] Retool URLs are correct
- [ ] App builds successfully
- [ ] Logo displays correctly (proxy handles CORS)
- [ ] Forms open in new tabs
- [ ] Colors are applied correctly
