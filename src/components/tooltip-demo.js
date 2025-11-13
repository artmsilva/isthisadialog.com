/* =====================
   Tooltip demo
   ===================== */
export class TooltipDemo extends HTMLElement {
  #pinned = false;
  #active = false;

  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin-bottom:.3rem">
        <strong>Tooltip energy</strong>
        <span class="tag">Hover drama</span>
      </header>
      <div class="surface" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem;">
        <button class="btn" id="save" aria-describedby="tip">💾 Save</button>
        <div id="tip" role="tooltip" class="tooltip-bubble" hidden>
          Totally not saving until you click, but thanks for hovering.
          <span class="tooltip-arrow" aria-hidden="true"></span>
        </div>
        <p class="muted" style="font-size:.8rem;text-align:center;max-width:22ch">Try hover vs focus with Tab. Bonus: pin it from controls.</p>
      </div>
      <p class="muted" style="margin-top:.4rem">PM: "Put the entire onboarding in the tooltip?" — UX: <em>internal screaming</em></p>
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
