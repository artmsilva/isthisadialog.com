/* =====================
   Quiz panel
   ===================== */
export class QuizPanel extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;align-items:center;gap:.5rem;margin-bottom:.4rem"><span aria-hidden="true">🧪</span><strong>Guess the pattern</strong></header>
      <p class="muted" style="font-size:.85rem;margin:.25rem 0 .75rem">Click an option and we'll roast your pattern recognition.</p>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.5rem">
        ${this.btn(
          "tooltip",
          "Opens on hover, follows the cursor, contains a full signup form."
        )}
        ${this.btn(
          "popover",
          "Opens on click, anchored to a button, has three filters and an Apply button."
        )}
        ${this.btn(
          "dialog",
          "Blocks scroll, greys out the page, refuses to let you leave without answering."
        )}
      </div>
      <div id="out" class="panel" style="margin-top:.6rem;font-size:.9rem"></div>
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
    return `<button type="button" class="btn" data-key="${key}" style="text-align:left;white-space:normal">${text}<div class="muted" style="font-size:.75rem;margin-top:.25rem">You picked: ${
      key[0].toUpperCase() + key.slice(1)
    }</div></button>`;
  }

  render(key) {
    const map = {
      tooltip: `<strong style="color:var(--rose)">Tooltip‑possessed‑by‑dialog.</strong> If it has a form and steals focus, it's not a tooltip — it's a cry for help.`,
      popover: `<strong style="color:var(--accent)">Yeah, that's a popover.</strong> Little app, big vibes, still lets you use the page.`,
      dialog: `<strong style="color:var(--accent)">Correct, brave soul.</strong> That's a dialog. Please give it a good accessible name and an ESC key exit.`,
    };
    this.out.innerHTML = map[key] || "";
  }
}

customElements.define("quiz-panel", QuizPanel);
