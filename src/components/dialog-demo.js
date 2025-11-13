/* =====================
   Dialog demo (native <dialog>)
   ===================== */
export class DialogDemo extends HTMLElement {
  #dlg;

  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:center;gap:1rem;margin-bottom:0.75rem;flex-wrap:wrap">
        <strong style="font-size:1.1rem">Dialog Demo</strong>
        <span class="tag">Modal & blocking</span>
      </header>
      <div class="surface surface-rose" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.5rem;padding:1.5rem;min-height:11rem">
        <p class="muted" style="text-align:center;max-width:35ch;margin:0">Dialogs block page interaction and trap focus. They're perfect for critical confirmations, but shouldn't be overused.</p>
        <button class="btn btn-rose" id="open" style="font-size:1rem;padding:0.75rem 1.5rem">⚠️ Open Dialog</button>
      </div>
      <p class="muted" style="margin-top:1rem;font-size:.85rem"><strong>Pattern:</strong> Use dialogs only for critical decisions. Too many dialogs = frustrated users. Respect their time.</p>

      <dialog class="dialog" id="dlg" aria-labelledby="title" aria-modal="true">
        <h3 id="title" class="title" style="font-size:1.3rem;margin-bottom:1rem">Really delete everything?</h3>
        <p class="muted" style="margin:0 0 1rem;line-height:1.6">This action cannot be undone. Please confirm you want to proceed.</p>
        <div class="muted" style="display:flex;justify-content:space-between;align-items:center;font-size:.8rem;margin:1.5rem 0 1rem;padding-top:1rem;border-top:1px solid var(--border)"><span>Press ESC or click backdrop</span><span><code>role="dialog" aria-modal="true"</code></span></div>
        <form method="dialog" style="display:flex;justify-content:flex-end;gap:0.75rem;margin:0">
          <button class="btn" value="cancel">Cancel</button>
          <button class="btn btn-rose" value="confirm">Delete Anyway</button>
        </form>
      </dialog>
    `;

    this.#dlg = this.querySelector("#dlg");
    this.querySelector("#open")?.addEventListener("click", () =>
      this.#dlg.showModal()
    );
    this.#dlg.addEventListener("cancel", (e) => {
      /* allow ESC */
    });
    document.addEventListener("open-dialog", () => this.#dlg.showModal());
  }
}

customElements.define("dialog-demo", DialogDemo);
