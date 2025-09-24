# Theme System Documentation

## Overview
This project now includes a comprehensive theme system that allows you to define colors and other design tokens in a centralized location and use them throughout your application. This eliminates hardcoded colors and makes it easy to maintain consistent styling.

## Setup
The theme system consists of three main parts:

1. **Theme Configuration** (`src/config/theme.js`) - Defines all colors, spacing, typography, etc.
2. **Theme Provider** (`src/providers/ThemeProvider.js`) - Provides theme context to the app
3. **Usage in Components** - Use the `useTheme` hook to access theme values

## Theme Configuration
All theme values are defined in `src/config/theme.js`. You can customize:

- **Colors**: Primary, secondary, semantic colors (success, warning, error), backgrounds, text, borders
- **Spacing**: Consistent spacing scale
- **Typography**: Font families, sizes, weights, line heights
- **Border Radius**: Consistent border radius values
- **Shadows**: Box shadow utilities
- **Breakpoints**: Responsive design breakpoints

### Example Color Usage
```javascript
// In theme.js
export const theme = {
  colors: {
    primary: {
      500: '#3b82f6', // Main primary color
      600: '#2563eb', // Hover state
      700: '#1d4ed8', // Active state
    },
    background: {
      primary: '#ffffff',
      secondary: '#f9fafb',
    },
  },
};
```

## Using the Theme in Components
To use theme colors in your components:

1. Import the `useTheme` hook
2. Use the provided utility functions to get theme values
3. Apply them to your styles

### Basic Usage
```javascript
import { useTheme } from '../providers/ThemeProvider';

function MyComponent() {
  const { getColor, getColorWithOpacity } = useTheme();

  return (
    <div style={{ backgroundColor: getColor('background.primary') }}>
      <h1 style={{ color: getColor('text.primary') }}>
        My Component
      </h1>
      <button
        style={{
          backgroundColor: getColor('primary.500'),
          color: getColor('text.inverse'),
        }}
      >
        Click me
      </button>
    </div>
  );
}
```

### Advanced Usage
```javascript
function AdvancedComponent() {
  const {
    getColor,
    getColorWithOpacity,
    getBorderRadius,
    getShadow,
    getSpacing,
    getTypography
  } = useTheme();

  return (
    <div
      style={{
        padding: getSpacing('4'),
        borderRadius: getBorderRadius('lg'),
        boxShadow: getShadow('md'),
        backgroundColor: getColor('background.secondary'),
      }}
    >
      <h2
        style={{
          fontSize: getTypography('fontSize', '2xl'),
          fontWeight: getTypography('fontWeight', 'bold'),
          color: getColor('text.primary'),
        }}
      >
        Advanced Component
      </h2>
      <p
        style={{
          color: getColorWithOpacity('text.secondary', 0.8),
          lineHeight: getTypography('lineHeight', 'relaxed'),
        }}
      >
        This component uses advanced theme features.
      </p>
    </div>
  );
}
```

## Available Theme Utilities

### Color Utilities
- `getColor(path, fallback)` - Get a color value (e.g., 'primary.500', 'background.primary')
- `getColorWithOpacity(path, opacity, fallback)` - Get color with opacity (0-1)

### Design Token Utilities
- `getSpacing(key)` - Get spacing value (e.g., '4' for 1rem)
- `getBorderRadius(key)` - Get border radius (e.g., 'md', 'lg')
- `getShadow(key)` - Get shadow (e.g., 'sm', 'md', 'lg')
- `getTypography(type, key)` - Get typography value (e.g., 'fontSize', 'xl')

### Direct Access
You can also access theme values directly:
```javascript
const { colors, spacing, typography } = useTheme();
const primaryColor = colors.primary[500];
```

## Color Naming Convention
Colors are organized hierarchically:
- `primary.500` - Main primary color
- `primary.600` - Hover state
- `primary.700` - Active state
- `background.primary` - Main background
- `text.primary` - Main text color
- `error.500` - Error color
- `success.500` - Success color

## Benefits
1. **Consistency**: All colors are defined in one place
2. **Maintainability**: Easy to update colors across the entire app
3. **Flexibility**: Support for opacity, hover states, and custom styling
4. **Type Safety**: Structured color definitions prevent typos
5. **Scalability**: Easy to add new colors or modify existing ones

## Example Implementation
See `src/app/login/page.js` for a complete example of how to use the theme system in a real component.

## Customization
To customize the theme:
1. Edit `src/config/theme.js` to add/modify colors
2. The changes will automatically apply to all components using the theme
3. No need to update individual components

## Best Practices
1. Use semantic color names (e.g., 'primary', 'error') instead of specific hex values
2. Leverage the opacity utilities for hover and disabled states
3. Use the spacing scale for consistent layouts
4. Test your theme changes across different components
