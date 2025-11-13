/* =====================
   Quiz panel
   ===================== */
export class QuizPanel extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem"><span aria-hidden="true" style="font-size:1.3rem">🧪</span><strong style="font-size:1.1rem">Pattern Recognition Quiz</strong></header>
      <p class="muted" style="font-size:.9rem;margin:0 0 1rem">Test your understanding. Which pattern fits each scenario?</p>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:1rem">
        ${this.btn(
          "tooltip",
          "Appears on hover showing keyboard shortcut (Ctrl+S)"
        )}
        ${this.btn(
          "popover",
          "Click to open a panel with filter options and buttons"
        )}
        ${this.btn(
          "dialog",
          "Blocks page, greys out background, asks for critical confirmation"
        )}
      </div>
      <div id="out" class="panel" style="margin-top:1.5rem;font-size:.95rem;min-height:3rem;display:flex;align-items:center"></div>
    `;

    this.out = this.querySelector("#out");
    this.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-key]");
      if (!b) return;
      const key = b.dataset.key;
      this.render(key);
    });
  }

  btn(key, text) {
    return `<button type="button" class="btn" data-key="${key}" style="text-align:left;white-space:normal;padding:1rem">
      <div style="font-weight:700;margin-bottom:0.5rem">${
        key[0].toUpperCase() + key.slice(1)
      }</div>
      <div class="muted" style="font-size:.85rem">${text}</div>
    </button>`;
  }

  render(key) {
    const map = {
      tooltip: `<strong style="color:var(--sky-light)">✓ Tooltip!</strong> Perfect for displaying keyboard shortcuts and brief hints without interrupting the user.`,
      popover: `<strong style="color:var(--accent)">✓ Popover!</strong> Great for filters, quick actions, and settings that don't require blocking the page.`,
      dialog: `<strong style="color:var(--rose-light)">✓ Dialog!</strong> Correct choice for critical confirmations. Always respect the user's attention—don't overuse.`,
    };
    this.out.innerHTML = map[key] || "";
  }
}

customElements.define("quiz-panel", QuizPanel);
