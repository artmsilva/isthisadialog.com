# Is This A Dialog? 🤔

> Educational chaos explaining tooltip vs popover vs dialog using accessible Web Components. No build step. No frameworks. Just vibes and ARIA.

[**🚀 Live Demo**](https://isthisadialog.com) | [**🤖 Agent Guide**](./agents.md)

## What Is This?

A tiny, interactive website that teaches the differences between tooltips, popovers, and dialogs through hands-on examples. Built for designers, developers, and anyone who's ever been in a meeting where someone said "just make it a popup" without specifying what kind.

### The Problem

- "Can you add a tooltip with a form in it?"
- "Make it a popup that blocks the page but isn't modal"
- "We need a dialog that doesn't trap focus"

**These are all real requests that make developers cry.** This site explains why.

## Features

✨ **Interactive Demos**: Hover, click, and keyboard navigate through real examples  
🎯 **Accessibility First**: Proper ARIA attributes, focus management, and keyboard support  
📱 **Responsive Design**: Works on all devices and screen sizes  
🚫 **Zero Dependencies**: No build tools, no frameworks, no package.json  
🧩 **Web Components**: Modern, reusable custom elements  
🎨 **Dark Mode**: Easy on the eyes during late-night coding sessions

## Quick Start

```bash
# Clone the repository
git clone https://github.com/artmsilva/isthisadialog.com.git

# Navigate to the directory
cd isthisadialog.com

# Open in your browser (no build step required!)
open isthisadialog.html
```

That's it! No `npm install`, no build process, no waiting. Just open the HTML file.

## The Three Patterns

### 🔵 Tooltip

- **When**: Explaining existing UI elements
- **Behavior**: Shows on hover/focus, hides automatically
- **Accessibility**: `aria-describedby`, no focus trap
- **Example**: "Save button - Ctrl+S"

### 🟣 Popover

- **When**: Lightweight interactions (filters, mini-forms)
- **Behavior**: Opens on click, contains interactive elements
- **Accessibility**: Light dialog, focus management, ESC to close
- **Example**: Color picker, date selector, filter panel

### 🔴 Dialog

- **When**: Critical decisions or complex forms
- **Behavior**: Blocks page interaction, focus trap, backdrop
- **Accessibility**: `aria-modal="true"`, focus trap, ESC handling
- **Example**: "Delete account?", login form, settings modal

## Technical Architecture

### Zero-Build Philosophy

This project demonstrates that modern web development doesn't always need complex build pipelines:

- **Native Web Components**: Custom elements with encapsulated behavior
- **CSS Custom Properties**: Theme system without preprocessors
- **Import Maps**: Module organization without bundling
- **Progressive Enhancement**: Works even if JavaScript fails

### Component Structure

```
src/
├── components/
│   ├── meme-site.js          # Main application shell
│   ├── tooltip-demo.js       # Tooltip pattern example
│   ├── popover-demo.js       # Popover pattern example
│   ├── dialog-demo.js        # Dialog pattern example
│   ├── site-controls.js      # Interactive controls
│   └── quiz-panel.js         # Educational quiz
├── styles/
│   └── main.css              # Design system and component styles
└── main.js                   # Application entry point
```

### Import Map Configuration

```javascript
{
  "imports": {
    "@components/": "./src/components/",
    "@styles/": "./src/styles/"
  }
}
```

## Accessibility Features

- **Keyboard Navigation**: Full keyboard support with visible focus indicators
- **Screen Reader Support**: Proper ARIA labels and announcements
- **Focus Management**: Logical focus flow and trap when needed
- **Color Contrast**: WCAG AA compliant color ratios
- **Semantic HTML**: Meaningful markup before enhancement

## Browser Support

- **Modern Browsers**: Chrome 54+, Firefox 63+, Safari 10.1+, Edge 79+
- **Web Components**: Uses polyfill-free custom elements
- **CSS Features**: Leverages modern CSS (custom properties, grid, etc.)
- **Progressive Enhancement**: Core content accessible without JavaScript

## Educational Use

Perfect for:

- **Design System Documentation**: Show interaction patterns clearly
- **Developer Training**: Hands-on accessibility best practices
- **UX Workshops**: Understanding user interaction patterns
- **Code Reviews**: Reference implementation for common patterns

## Development

### Running Locally

```bash
# Serve locally (optional - you can also open the file directly)
python3 -m http.server 8000
# or
npx serve .

# Open in browser
open http://localhost:8000
```

### Making Changes

1. Edit component files in `src/components/`
2. Modify styles in `src/styles/main.css`
3. Refresh browser (no build step!)
4. Test with keyboard navigation
5. Verify accessibility with screen reader

### Testing Checklist

- [ ] Keyboard navigation works for all interactive elements
- [ ] Focus indicators are visible and logical
- [ ] Screen reader announces content changes appropriately
- [ ] ESC key closes dialogs and popovers
- [ ] Color contrast meets WCAG standards
- [ ] Works without JavaScript (progressive enhancement)

## Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-pattern`)
3. **Test** accessibility thoroughly
4. **Commit** changes (`git commit -m 'Add amazing pattern'`)
5. **Push** to branch (`git push origin feature/amazing-pattern`)
6. **Create** a Pull Request

### Contribution Guidelines

- Maintain the zero-build philosophy
- Prioritize accessibility in all changes
- Document any new patterns or components
- Keep educational focus clear and practical
- Test with keyboard-only navigation

## License

MIT License - see [LICENSE](LICENSE) for details.

## Credits

Built for the designers who said "it's just a small change" and the developers who knew that was a lie.

---

**Remember**: Name the behavior first, not the pixels. "We need a confirmation dialog" ≠ "big centered card".

`#TeamTooltip` | `#PopoverEnjoyer` | `#DialogDefender`
