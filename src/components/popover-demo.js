/* =====================
   Popover demo (lightweight focus handling)
   ===================== */
export class PopoverDemo extends HTMLElement {
  #open = true;
  #anchor;
  #panel;

  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.75rem;flex-wrap:wrap">
        <strong style="font-size:1.1rem">Popover Demo</strong>
        <span class="tag">Click to toggle</span>
      </header>
      <div class="surface surface-purple" id="area" style="display:flex;align-items:center;justify-content:center;padding:1.5rem;">
        <button class="btn" id="anchor" aria-expanded="true" aria-haspopup="dialog" style="font-size:1rem">⚙️ Filters</button>
        <div class="popover" id="panel" role="dialog" aria-modal="false" aria-label="Filter options popover">
          <p style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin:0 0 1rem;font-weight:700"><strong>Display Options</strong><span class="muted" style="font-size:.7rem;font-weight:600">ESC to close</span></p>
          <label style="display:flex;align-items:center;gap:0.75rem;font-size:.9rem;margin-bottom:0.5rem;cursor:pointer"><input type="checkbox" checked> Show archived items</label>
          <label style="display:flex;align-items:center;gap:0.75rem;font-size:.9rem;margin-bottom:1rem;cursor:pointer"><input type="checkbox"> Include drafts</label>
          <div style="display:flex;justify-content:flex-end;gap:0.75rem;padding-top:1rem;border-top:1px solid var(--border)">
            <button class="btn" type="button" style="flex:1">Reset</button>
            <button class="btn btn-accent" type="button" style="flex:1;margin:0">Apply</button>
          </div>
        </div>
      </div>
      <p class="muted" style="margin-top:1rem;font-size:.85rem"><strong>Pattern:</strong> Popovers are great for settings, filters, and quick actions. Keep them lightweight and close with ESC.</p>
    `;

    this.#anchor = this.querySelector("#anchor");
    this.#panel = this.querySelector("#panel");
    const area = this.querySelector("#area");

    const setOpen = (open) => {
      this.#open = open;
      this.#panel.style.display = open ? "block" : "none";
      this.#anchor.setAttribute("aria-expanded", String(open));
      if (open) {
        this.#panel.querySelector("input,button")?.focus();
      } else {
        this.#anchor.focus();
      }
    };
    setOpen(this.#open);

    this.#anchor.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(!this.#open);
    });
    area.addEventListener("click", () => {
      if (this.#open) setOpen(false);
    });
    this.#panel.addEventListener("click", (e) => e.stopPropagation());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.#open) {
        setOpen(false);
      }
    });
    document.addEventListener("toggle-popover", () => setOpen(!this.#open));
  }
}

customElements.define("popover-demo", PopoverDemo);
