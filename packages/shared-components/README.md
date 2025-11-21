# O-RAN RIC Shared Components

**Version**: 2.0.0
**Component**: @oran-ric-ui/shared-components
**Type**: Shared UI Library

## Overview

Shared UI components and styles library for O-RAN RIC Unified Dashboard. Provides consistent Material Design theming, reusable components, and utility classes across all dashboard packages.

## Features

### 🎨 Material Design System

- Complete Material Design 3 color palette
- Material You adaptive theming
- O-RAN brand colors and theming
- Typography scale
- Shape system
- Elevation/shadow system

### 🧩 Reusable Components

- **StatusBadge**: Status indicators for pods, services, etc.
- **StatCard**: Statistics cards for dashboards
- More components coming soon...

### 🛠️ Utility Classes

- Typography utilities
- Spacing utilities (margin, padding)
- Color utilities
- Elevation utilities

## Installation

### As NPM Package (within monorepo)

```bash
# From any package
npm install @oran-ric-ui/shared-components
```

### Direct Import (Browser)

```html
<!-- Import styles -->
<link rel="stylesheet" href="../shared-components/styles/index.css">

<!-- Import components -->
<script src="../shared-components/components/StatusBadge.js"></script>
<script src="../shared-components/components/StatCard.js"></script>
```

## Usage

### Using Styles

#### Import in CSS

```css
@import url('@oran-ric-ui/shared-components/styles/index.css');

/* Or import specific files */
@import url('@oran-ric-ui/shared-components/styles/material-design.css');
@import url('@oran-ric-ui/shared-components/styles/oran-theme.css');
```

#### Use CSS Variables

```css
.my-component {
    background-color: var(--oran-primary);
    color: var(--md-on-primary);
    padding: var(--md-spacing-md);
    border-radius: var(--md-shape-medium);
    box-shadow: var(--md-shadow-02);
}
```

### Using Components

#### StatusBadge

```javascript
// Create a simple status badge
const badge = StatusBadge.create('running', 'Running');
document.body.appendChild(badge);

// Create badge for Kubernetes pod
const podBadge = StatusBadge.forPodPhase('Running');
document.body.appendChild(podBadge);

// Create signal quality badge
const rsrpBadge = StatusBadge.forSignalQuality(-85, 'rsrp');  // Good
const sinrBadge = StatusBadge.forSignalQuality(18, 'sinr');   // Good
```

#### StatCard

```javascript
// Create a single stat card
const card = StatCard.create({
    title: 'xApps Running',
    value: 5,
    icon: 'apps',
    color: 'var(--oran-primary)',
    subtitle: 'All healthy'
});
document.body.appendChild(card);

// Create a grid of cards
const cards = [
    {
        title: 'Platform Pods',
        value: 12,
        icon: 'cloud_done',
        color: 'var(--oran-status-running)'
    },
    {
        title: 'xApps',
        value: 5,
        icon: 'apps',
        color: 'var(--oran-primary)'
    },
    {
        title: 'Services',
        value: 20,
        icon: 'settings_ethernet',
        color: 'var(--oran-status-pending)'
    },
    {
        title: 'Uptime',
        value: '30m',
        icon: 'timeline',
        color: 'var(--oran-accent)'
    }
];

const grid = StatCard.createGrid(cards, 4);  // 4 columns
document.body.appendChild(grid);
```

## CSS Class Reference

### Status Badges

```html
<span class="status-badge status-running">Running</span>
<span class="status-badge status-pending">Pending</span>
<span class="status-badge status-error">Error</span>
<span class="status-badge status-unknown">Unknown</span>
```

### Signal Quality Badges

```html
<span class="signal-quality-badge signal-excellent">Excellent</span>
<span class="signal-quality-badge signal-good">Good</span>
<span class="signal-quality-badge signal-fair">Fair</span>
<span class="signal-quality-badge signal-poor">Poor</span>
```

### Cards

```html
<div class="oran-card">
    <div class="oran-card-header">Card Header</div>
    <div class="oran-card-body">Card content...</div>
</div>
```

### Buttons

```html
<button class="oran-btn oran-btn-primary">Primary Button</button>
<button class="oran-btn oran-btn-secondary">Secondary Button</button>
```

### Tables

```html
<table class="oran-table">
    <thead>
        <tr>
            <th>Column 1</th>
            <th>Column 2</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Data 1</td>
            <td>Data 2</td>
        </tr>
    </tbody>
</table>
```

## Color Palette

### Primary Colors

```css
--oran-primary: #673ab7;      /* Deep Purple */
--oran-secondary: #ffc107;    /* Amber */
--oran-accent: #009688;       /* Teal */
```

### Status Colors

```css
--oran-status-running: #4caf50;   /* Green */
--oran-status-pending: #ff9800;   /* Orange */
--oran-status-error: #f44336;     /* Red */
--oran-status-unknown: #9e9e9e;   /* Grey */
```

### Signal Quality Colors

```css
--oran-signal-excellent: #4caf50;  /* Green */
--oran-signal-good: #8bc34a;       /* Light Green */
--oran-signal-fair: #ff9800;       /* Orange */
--oran-signal-poor: #f44336;       /* Red */
```

## Typography Scale

```css
--md-display-large-size: 57px;
--md-headline-medium-size: 28px;
--md-title-large-size: 22px;
--md-body-large-size: 16px;
--md-label-large-size: 14px;
```

## Spacing Scale

```css
--md-spacing-xs: 4px;
--md-spacing-sm: 8px;
--md-spacing-md: 16px;
--md-spacing-lg: 24px;
--md-spacing-xl: 32px;
--md-spacing-xxl: 48px;
```

## Shape Scale

```css
--md-shape-none: 0;
--md-shape-extra-small: 4px;
--md-shape-small: 8px;
--md-shape-medium: 12px;
--md-shape-large: 16px;
--md-shape-extra-large: 28px;
--md-shape-full: 9999px;
```

## Elevation/Shadow System

```css
--md-shadow-01: 0 1px 2px 0 rgba(0, 0, 0, 0.3), 0 1px 3px 1px rgba(0, 0, 0, 0.15);
--md-shadow-02: 0 1px 2px 0 rgba(0, 0, 0, 0.3), 0 2px 6px 2px rgba(0, 0, 0, 0.15);
--md-shadow-03: 0 4px 8px 3px rgba(0, 0, 0, 0.15), 0 1px 3px 0 rgba(0, 0, 0, 0.3);
--md-shadow-04: 0 6px 10px 4px rgba(0, 0, 0, 0.15), 0 2px 3px 0 rgba(0, 0, 0, 0.3);
--md-shadow-05: 0 8px 12px 6px rgba(0, 0, 0, 0.15), 0 4px 4px 0 rgba(0, 0, 0, 0.3);
```

## Dark Theme Support

Enable dark theme by adding data attribute:

```html
<html data-theme="dark">
```

Or programmatically:

```javascript
document.documentElement.setAttribute('data-theme', 'dark');
```

## Development

### Adding New Components

1. Create component file in `components/`:

```javascript
// components/MyComponent.js
class MyComponent {
    static create(options) {
        // Component logic
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = MyComponent;
}
```

2. Add styles in `styles/oran-theme.css`

3. Update README with usage examples

### Testing

```bash
npm test
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Related Packages

- `main-dashboard`: Main dashboard application
- `beam-query-ui`: Beam KPI query interface

## Changelog

### v2.0.0 (2025-11-21)

- ✨ Initial release with Material Design system
- ✨ O-RAN brand theming
- ✨ StatusBadge component
- ✨ StatCard component
- ✨ Complete color palette
- ✨ Typography and spacing scales
- ✨ Dark theme support

## License

Apache-2.0

## Author

Tsai Hsiu-Chi (thc1006)
