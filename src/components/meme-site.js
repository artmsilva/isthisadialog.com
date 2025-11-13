/* =====================
   <meme-site>
   ===================== */
export class MemeSite extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="container">
        <header class="hero">
          <span class="badge"><span aria-hidden="true" style="display:inline-block;width:0.6rem;height:0.6rem;border-radius:999px;background:var(--accent);animation: pulse 2s ease-in-out infinite"></span> Pattern Laboratory</span>
          <h1 class="title">Is This A Dialog?</h1>
          <p>Master the three pillars of accessible UI patterns. Learn when to use tooltips, popovers, and dialogs—and when NOT to.</p>
        </header>

        <section class="grid grid-3" aria-label="Pattern definitions">
          ${this.card(
            "Tooltip",
            "💬",
            "Non-intrusive helper text that appears on hover or focus. Shows context without demanding attention.",
            "<code>aria-describedby</code> • No focus trap • ESC does nothing",
            "sky"
          )}
          ${this.card(
            "Popover",
            "📌",
            "Lightweight overlay for filters, menus, or quick actions. Interactive but not modal—page stays accessible.",
            "<code>role=\"dialog\"</code> • Light focus handling • ESC closes",
            "purple"
          )}
          ${this.card(
            "Dialog",
            "⚠️",
            "Full-screen blocking modal. For critical decisions, forms, or confirmations that demand the user's complete focus.",
            "<code>&lt;dialog&gt;</code> • Focus trap • ESC closes • Backdrop blur",
            "rose"
          )}
        </section>

        <site-controls></site-controls>

        <section class="grid grid-3" style="margin:2rem 0">
          <tooltip-demo class="panel"></tooltip-demo>
          <popover-demo class="panel"></popover-demo>
          <dialog-demo class="panel"></dialog-demo>
        </section>

        <quiz-panel class="panel callout"></quiz-panel>

        <section class="container" style="padding:2rem 0 1rem">
          <p class="muted" style="font-size:.9rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">
            <span><strong>Core Principle:</strong> Name the interaction first, then choose the component. "Delete account" = dialog. "Filter options" = popover. "Keyboard shortcut" = tooltip.</span>
          </p>
        </section>

        <footer style="text-align:center;font-size:.85rem;color:var(--muted);border-top:1px solid var(--border);padding-top:1.5rem;margin-top:2rem">
          <p>Built with vanilla Web Components • Zero dependencies • Fully accessible • <a href="https://github.com/artmsilva/isthisadialog.com" style="color:var(--sky-light);transition:var(--transition)" onmouseover="this.style.opacity='0.7'" onmouseout="this.style.opacity='1'">View on GitHub</a></p>
        </footer>
      </div>

      <style>
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
      </style>
    `;
  }

  card(title, icon, body, foot, theme) {
    const themeVars = {
      sky: { color: 'var(--sky)', bg: 'rgba(91, 183, 243, 0.1)' },
      purple: { color: 'var(--purple-light)', bg: 'rgba(184, 158, 255, 0.1)' },
      rose: { color: 'var(--rose-light)', bg: 'rgba(255, 107, 157, 0.1)' }
    };
    const { color, bg } = themeVars[theme] || themeVars.sky;
    
    return `
      <article class="panel" style="display:flex;flex-direction:column;gap:0.75rem">
        <h2 style="display:flex;align-items:center;gap:0.75rem;font-size:1.3rem;font-weight:800;margin:0">
          <span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:2rem;height:2rem;border-radius:999px;background:${bg};color:${color};font-size:1.1rem">${icon}</span>
          ${title}
        </h2>
        <p style="margin:0;line-height:1.6">${body}</p>
        <p class="muted" style="font-size:.85rem;margin:0">${foot}</p>
      </article>
    `;
  }
}

customElements.define("meme-site", MemeSite);
