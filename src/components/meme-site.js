/* =====================
   <meme-site>
   ===================== */
export class MemeSite extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="container">
        <header class="hero">
          <span class="badge"><span aria-hidden="true" style="display:inline-block;width:.5rem;height:.5rem;border-radius:999px;background:var(--accent)"></span> UX / A11y Drama Dept.</span>
          <h1 class="title">Popover vs Tooltip vs Dialog</h1>
          <p>Educational chaos. No build step. No frameworks. Just vibes and ARIA.</p>
        </header>

        <section class="grid grid-3" aria-label="Quick definitions">
          ${this.card(
            "Tooltip",
            "?",
            "Tiny, polite. Shows on <code>hover / focus</code>. Explains, doesn't negotiate.",
            "A11y: Usually <code>aria-describedby</code>. No focus trap. ESC does nothing.",
            "sky"
          )}
          ${this.card(
            "Popover",
            "☰",
            "Medium chaos. Shows on click. Can contain buttons, toggles, feelings.",
            "A11y: Often a small <code>dialog</code> or <code>menu</code>. Should trap focus while open.",
            "purple"
          )}
          ${this.card(
            "Dialog",
            "⚠️",
            'Big & loud. Blocks the page. Asks "Are you REALLY sure?" at least once.',
            'A11y: Real <code>&lt;dialog aria-modal="true" /&gt;</code>. Focus trap. ESC closes. Please.',
            "rose"
          )}
        </section>

        <site-controls></site-controls>

        <section class="grid grid-3" style="margin:1rem 0 1.5rem">
          <tooltip-demo class="panel"></tooltip-demo>
          <popover-demo class="panel"></popover-demo>
          <dialog-demo class="panel"></dialog-demo>
        </section>

        <quiz-panel class="panel callout"></quiz-panel>

        <section class="container" style="padding:1.25rem 0 .5rem">
          <p class="muted" style="font-size:.8rem;display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap">
            <span>Remember: name the behavior first, not the pixels. "We need a confirmation dialog" ≠ "big centered card".</span>
            <span><code>#TeamTooltip</code> | <code>#PopoverEnjoyer</code> | <code>#DialogDefender</code></span>
          </p>
        </section>

        <footer class="muted" style="text-align:center;font-size:.75rem;border-top:1px solid var(--border);padding-top:.75rem;margin-top:1rem">Built for the designers who said "it's just a small change" and the devs who knew that was a lie.</footer>
      </div>
    `;
  }

  card(title, icon, body, foot, theme) {
    const badgeColor =
      theme === "sky"
        ? "var(--sky)"
        : theme === "purple"
        ? "var(--purple)"
        : "var(--rose)";
    return `
      <article class="panel" style="display:flex;flex-direction:column;gap:.5rem">
        <h2 style="display:flex;align-items:center;gap:.5rem;font-size:1.05rem;font-weight:700">
          <span aria-hidden="true" style="display:inline-flex;align-items:center;justify-content:center;width:1.5rem;height:1.5rem;border-radius:999px;background:color-mix(in oklab, ${badgeColor}, transparent 80%)">${icon}</span>
          ${title}
        </h2>
        <p>${body}</p>
        <p class="muted" style="font-size:.8rem">${foot}</p>
      </article>
    `;
  }
}

customElements.define("meme-site", MemeSite);
