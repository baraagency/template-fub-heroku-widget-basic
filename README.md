# FUB Retool Forms App

A React-based web application that acts as a bridge between FUB (Follow Up Boss) and Retool forms, allowing seamless integration and form navigation.

## Features

- **FUB Integration**: Seamlessly integrates with Follow Up Boss CRM
- **Dynamic Forms**: Configurable form buttons loaded from environment variables
- **Customizable Colors**: Full color scheme customization through environment variables
- **Responsive Design**: Built with Material-UI for modern, responsive interface
- **Team Branding**: Logo included locally (no external dependencies)

## Available Scripts

In the project directory, you can run:

### `npm run dev` or `yarn dev`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm start` or `yarn start`

Runs the production server.\
Open [http://localhost:8080](http://localhost:8080) to view it in the browser.

### `npm run build` or `yarn build`

Builds the app for production to the `build` folder.

## Configuration

### Environment Variables

Create a `.env` file in your project root with the following variables:

#### Required Variables
- `REACT_APP_ITEMS`: JSON string of form configurations
- `REACT_APP_BASE_RETOOL_URL`: Base URL for Retool forms

#### Optional Color Variables
- `REACT_APP_PRIMARY_COLOR`: Button/primary color (default: #B99D7A)
- `REACT_APP_SECONDARY_COLOR`: Secondary color (default: #080808)
- `REACT_APP_BACKGROUND_COLOR`: Background color (default: #FFFFFF)

#### Server Configuration
- `PORT`: Server port (default: 8080)

### Example Configuration

```bash
# Form Configuration
REACT_APP_ITEMS=[{"formName":"Appointment Set Form","url":"/form-id"}]
REACT_APP_BASE_RETOOL_URL=https://yourcompany.retool.com/app/

# Color Configuration
REACT_APP_PRIMARY_COLOR=#B99D7A
REACT_APP_SECONDARY_COLOR=#080808
REACT_APP_BACKGROUND_COLOR=#FFFFFF

# Server Configuration
PORT=8080
```

## Color Customization

The app supports full color scheme customization through environment variables:

- **Primary Color**: Used for buttons and primary UI elements
- **Secondary Color**: Used for secondary UI elements and text
- **Background Color**: Used for the main background and paper surfaces

If color variables are not set, the app will use the default color scheme:
- Primary: Warm beige (#B99D7A)
- Secondary: Dark gray (#080808)
- Background: White (#FFFFFF)

## Logo

The app includes a local logo file (`edre_logo_01.png`) that gets deployed with your application. This approach:
- Eliminates CORS issues
- Ensures reliable logo display
- Requires no external configuration
- Works seamlessly in all environments

## Learn More

To learn React, check out the [React documentation](https://reactjs.org/).
