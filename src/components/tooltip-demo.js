/* =====================
   Tooltip demo
   ===================== */
export class TooltipDemo extends HTMLElement {
  #pinned = false;
  #active = false;

  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.75rem;flex-wrap:wrap">
        <strong style="font-size:1.1rem">Tooltip Demo</strong>
        <span class="tag">Hover or focus with Tab</span>
      </header>
      <div class="surface" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;padding:1.5rem;">
        <button class="btn" id="save" aria-describedby="tip" style="font-size:1rem;padding:0.75rem 1.5rem">💾 Save Document</button>
        <div id="tip" role="tooltip" class="tooltip-bubble" hidden>
          Saves to your current project (Ctrl+S)
          <span class="tooltip-arrow" aria-hidden="true"></span>
        </div>
        <p class="muted" style="font-size:.85rem;text-align:center;margin:0">Hover or Tab over the button to see the tooltip. Can pin it using controls below.</p>
      </div>
      <p class="muted" style="margin-top:1rem;font-size:.85rem"><strong>Pattern:</strong> Use tooltips for keyboard shortcuts, hints, or brief explanations. Never put critical info only in a tooltip.</p>
    `;

    const btn = this.querySelector("#save");
    const tip = this.querySelector("#tip");
    const show = () => {
      this.#active = true;
      tip.hidden = false;
    };
    const hide = () => {
      this.#active = false;
      if (!this.#pinned) tip.hidden = true;
    };

    btn.addEventListener("mouseenter", show);
    btn.addEventListener("mouseleave", hide);
    btn.addEventListener("focus", show);
    btn.addEventListener("blur", hide);

    document.addEventListener("pin-tooltip", (e) => {
      this.#pinned = !!e.detail.pin;
      tip.hidden = !(this.#pinned || this.#active);
    });
  }
}

customElements.define("tooltip-demo", TooltipDemo);
