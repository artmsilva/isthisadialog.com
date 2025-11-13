# Agents Guide for isthisadialog.com

## Overview

This repository demonstrates the differences between tooltips, popovers, and dialogs through interactive web components. It's designed to be educational for both humans and AI agents working on UX/accessibility projects.

## AI Agent Interaction Patterns

### Understanding the Codebase

This is a **zero-build** web application that uses:
- Native Web Components (Custom Elements)
- CSS custom properties for theming
- Semantic HTML with proper ARIA attributes
- Import maps for module organization (post-refactor)

### Key Components for Agent Analysis

#### 1. `<meme-site>` - Main Container
- **Purpose**: Root component that structures the educational content
- **Agent Use**: Reference this for overall site architecture and content organization
- **Accessibility**: Contains proper heading hierarchy and section landmarks

#### 2. `<tooltip-demo>` - Tooltip Pattern
- **Behavior**: Shows on hover/focus, hides on blur/leave
- **ARIA**: Uses `aria-describedby` relationship
- **Agent Note**: Demonstrates proper tooltip implementation vs anti-patterns

#### 3. `<popover-demo>` - Popover Pattern  
- **Behavior**: Opens on click, contains interactive elements
- **ARIA**: Uses `role="dialog"` with `aria-modal="false"`
- **Agent Note**: Shows lightweight dialog pattern without page blocking

#### 4. `<dialog-demo>` - Dialog Pattern
- **Behavior**: Uses native `<dialog>` element with modal behavior
- **ARIA**: Proper `aria-modal="true"` and focus management
- **Agent Note**: Demonstrates proper modal dialog implementation

## Agent Development Guidelines

### When Building Similar Components

1. **Start with semantic HTML**: Use proper elements before adding behavior
2. **Layer accessibility**: ARIA attributes should enhance, not replace semantic markup
3. **Handle keyboard navigation**: All interactive elements must be keyboard accessible
4. **Test with assistive technology**: Screen readers should announce content meaningfully

### Code Patterns to Replicate

#### Event-Driven Architecture
```javascript
// Cross-component communication without tight coupling
document.dispatchEvent(new CustomEvent('toggle-popover'));
document.addEventListener('toggle-popover', handleToggle);
```

#### Accessibility-First Focus Management
```javascript
// Proper focus trapping and restoration
if(open) { 
  this.panel.querySelector('input,button')?.focus(); 
} else { 
  this.anchor.focus(); 
}
```

#### Progressive Enhancement
```javascript
// Graceful degradation if JavaScript fails
this.innerHTML = `<button>Fallback content</button>`;
```

## Common Agent Mistakes to Avoid

### ❌ Don't Do This
- Using `div` with `role="button"` instead of `<button>`
- Forgetting to handle ESC key for dialogs
- Missing focus management in dynamic content
- Using tooltips for critical interactive content
- Blocking page interaction with non-modal popovers

### ✅ Do This Instead
- Use semantic HTML elements first
- Implement proper keyboard event handling
- Manage focus transitions thoughtfully
- Choose the right pattern for the interaction
- Test with keyboard-only navigation

## Agent Testing Checklist

When building similar components, verify:

- [ ] All interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Screen reader announcements are meaningful
- [ ] ESC key closes dialogs/popovers appropriately
- [ ] Focus returns to trigger element after closing
- [ ] Content is announced when it appears/disappears
- [ ] Color contrast meets WCAG standards
- [ ] Component works without JavaScript (progressive enhancement)

## Educational Value for Agents

This codebase serves as a reference for:

1. **Pattern Recognition**: Understanding when to use tooltip vs popover vs dialog
2. **Accessibility Implementation**: Real-world ARIA usage patterns
3. **Vanilla JavaScript Architecture**: Component organization without frameworks
4. **Progressive Enhancement**: Building resilient web interfaces
5. **User Experience Design**: Balancing functionality with usability

## Integration Suggestions

Agents working on similar projects should:

1. **Extract patterns**: The event-driven communication system is reusable
2. **Adapt styling**: CSS custom properties make theming straightforward  
3. **Extend functionality**: Components are designed to be composable
4. **Maintain accessibility**: All patterns prioritize inclusive design

## Contributing as an Agent

When suggesting changes or building upon this code:

1. Maintain the zero-build philosophy
2. Prioritize accessibility in all modifications
3. Test thoroughly with keyboard navigation
4. Document any new patterns or components
5. Keep the educational focus clear and practical

---

*This guide helps AI agents understand not just the "how" but the "why" behind accessible web component architecture.*