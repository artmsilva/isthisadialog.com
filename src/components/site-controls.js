/* =====================
   Controls (pin tooltip, toggle popover, open dialog)
   ===================== */
export class SiteControls extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="controls">
        <span class="muted" style="font-size:.8rem">Chaos controls:</span>
        <label class="switch">
          <input id="pin-tooltip" type="checkbox" />
          <span>Pin tooltip forever (devs hate this one trick)</span>
        </label>
        <button class="btn" id="toggle-popover" type="button">Close the over‑engineered popover</button>
        <button class="btn btn-rose" id="open-dialog" type="button">Summon dramatic destructive dialog</button>
      </div>
    `;
    this.querySelector("#pin-tooltip")?.addEventListener("change", (e) => {
      const pin = e.target.checked;
      document.dispatchEvent(
        new CustomEvent("pin-tooltip", { detail: { pin } })
      );
    });
    this.querySelector("#toggle-popover")?.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("toggle-popover"));
    });
    this.querySelector("#open-dialog")?.addEventListener("click", () => {
      document.dispatchEvent(new CustomEvent("open-dialog"));
    });
  }
}

customElements.define("site-controls", SiteControls);
