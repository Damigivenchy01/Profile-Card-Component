# Profile Card Component

A responsive, accessible profile card component built with semantic HTML, modern CSS, and vanilla JavaScript.

## Project Structure

```
profile-card/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
```

## Files Overview

### index.html

- Semantic HTML structure
- All required data-testid attributes
- Accessible markup with proper ARIA labels
- Linked CSS and JavaScript files

### styles.css

- Modern CSS with Flexbox/Grid
- Responsive design for mobile, tablet, desktop
- CSS custom properties for theming
- Accessibility-focused styles
- Smooth animations and transitions

### script.js

- Real-time clock with milliseconds
- DOM manipulation and event handling
- Utility functions for accessibility

## Quick Start with Live Server

### Prerequisites

- Install Visual Studio Code
- Install the Live Server extension

### Steps to Run

1. **Open the project in VS Code:**

   ```bash
   code profile-card
   ```

2. **Start Live Server:**

   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Or click "Go Live" in the status bar

3. **The application will automatically open in your browser at:**
   ```
   http://localhost:5500
   ```

### Alternative: Using Live Server via Command Line

If you have Live Server installed globally:

```bash
# Install Live Server globally
npm install -g live-server

# Navigate to project directory and run
cd profile-card
live-server
```

## Features

- ✅ **Semantic HTML**: Proper use of `<article>`, `<section>`, `<nav>`, `<figure>`
- ✅ **Responsive Design**: Mobile-first, adapts to tablet and desktop
- ✅ **Accessibility**: Keyboard navigation, focus indicators, screen reader friendly
- ✅ **Real-time Updates**: Current time in milliseconds
- ✅ **Social Links**: Secure external links opening in new tabs
- ✅ **Testing Ready**: All required data-testid attributes

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Testing

### Manual Testing Checklist

```bash
- [ ] Load page - all elements render correctly
- [ ] Check responsive design at different screen sizes
- [ ] Verify keyboard navigation (Tab key)
- [ ] Click social links (open in new tab)
- [ ] Confirm time updates every second
- [ ] Validate focus indicators are visible
```

### Automated Test Selectors

Use these data-testid attributes in your test framework:

```javascript
// Core elements
const profileCard = document.querySelector('[data-testid="test-profile-card"]');
const userName = document.querySelector('[data-testid="test-user-name"]');
const userBio = document.querySelector('[data-testid="test-user-bio"]');
const userTime = document.querySelector('[data-testid="test-user-time"]');
const userAvatar = document.querySelector('[data-testid="test-user-avatar"]');
const socialLinks = document.querySelector(
  '[data-testid="test-user-social-links"]'
);
const hobbies = document.querySelector('[data-testid="test-user-hobbies"]');
const dislikes = document.querySelector('[data-testid="test-user-dislikes"]');

// Individual social links
const twitter = document.querySelector(
  '[data-testid="test-user-social-twitter"]'
);
const linkedin = document.querySelector(
  '[data-testid="test-user-social-linkedin"]'
);
const github = document.querySelector(
  '[data-testid="test-user-social-github"]'
);
const codepen = document.querySelector(
  '[data-testid="test-user-social-codepen"]'
);
```

## Customization

### Styling (styles.css)

Modify CSS custom properties at the top of `styles.css`:

```css
:root {
  --primary-color: #3a86ff;
  --secondary-color: #8338ec;
  --text-color: #333;
  --light-bg: #f8f9fa;
  --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  --border-radius: 12px;
  --transition: all 0.3s ease;
}
```

### Content (index.html)

Update these sections:

- User name and biography
- Social media links and URLs
- Hobbies and dislikes lists
- Default avatar image source

### Functionality (script.js)

Key functions to modify:

- `updateTime()` - Time display logic
- Animation timing and effects

## Development

### Adding New Features

1. **New Social Link**:

   ```html
   <li>
     <a
       href="your-url"
       class="social-link"
       target="_blank"
       rel="noopener noreferrer"
       data-testid="test-user-social-yournetwork"
     >
       Your Network
     </a>
   </li>
   ```

2. **New Interest Section**:
   ```html
   <section class="interest-section">
     <h3 class="interest-title">New Section</h3>
     <ul class="interest-list" data-testid="test-user-newsection">
       <li class="interest-item">Item 1</li>
     </ul>
   </section>
   ```

## Troubleshooting

### Common Issues

1. **Live Server not starting**:

   - Ensure VS Code Live Server extension is installed
   - Check if port 5500 is available
   - Try restarting VS Code

2. **Time not updating**:

   - Check JavaScript console for errors
   - Verify setInterval is functioning

3. **Styles not loading**:
   - Verify CSS file path in HTML
   - Check for 404 errors in network tab

### Live Server Features

- Auto-reload on file changes
- Hot reload for CSS updates
- Support for multiple browsers
- Custom port configuration (if needed)

## License

MIT License - free for personal and commercial use.

---

## Support

For issues or questions:

1. Check browser console for errors
2. Verify all files are in the same directory
3. Ensure Live Server extension is properly installed
4. Test with a modern browser with JavaScript enabled
