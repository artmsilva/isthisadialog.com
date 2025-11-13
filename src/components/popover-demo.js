/* =====================
   Popover demo (lightweight focus handling)
   ===================== */
export class PopoverDemo extends HTMLElement {
  #open = true;
  #anchor;
  #panel;

  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin-bottom:.3rem">
        <strong>Popover chaos</strong>
        <span class="tag">Commitment issues</span>
      </header>
      <div class="surface surface-purple" id="area" style="display:flex;align-items:center;justify-content:center;padding:1rem;">
        <button class="btn" id="anchor" aria-expanded="true" aria-haspopup="dialog">⚙️ Filter</button>
        <div class="popover" id="panel" role="dialog" aria-modal="false" aria-label="Unnecessarily intense filter popover">
          <p style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin:.25rem 0 .5rem"><strong>1700 options</strong><span class="muted" style="font-size:.7rem">ESC or click outside to close</span></p>
          <label style="display:flex;align-items:center;gap:.5rem;font-size:.85rem;margin-bottom:.25rem"><input type="checkbox" checked> Show only things that don't exist</label>
          <label style="display:flex;align-items:center;gap:.5rem;font-size:.85rem;margin-bottom:.5rem"><input type="checkbox"> Include future roadmap items</label>
          <div style="display:flex;justify-content:flex-end;gap:.5rem">
            <button class="btn" type="button">Reset (does nothing)</button>
            <button class="btn btn-accent" type="button">Apply</button>
          </div>
        </div>
      </div>
      <p class="muted">Design: "It's just a popover." — Devs: "It's a second product."</p>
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
