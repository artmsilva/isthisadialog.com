/* =====================
   Dialog demo (native <dialog>)
   ===================== */
export class DialogDemo extends HTMLElement {
  #dlg;

  connectedCallback() {
    this.innerHTML = `
      <header style="display:flex;justify-content:space-between;align-items:center;gap:.5rem;margin-bottom:.3rem">
        <strong>Dialog supremacy</strong>
        <span class="tag">Big main character</span>
      </header>
      <div class="surface surface-rose" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;padding:1rem;min-height:10.5rem">
        <p class="muted" style="text-align:center;max-width:30ch">A real dialog blocks the page, traps focus, and closes on ESC. A fake one just vibes on top of your layout.</p>
        <button class="btn btn-rose" id="open">Open the chaos modal</button>
      </div>
      <p class="muted">If it blocks the page and traps focus, congrats: you've entered <strong>dialog land</strong>.</p>

      <dialog class="dialog" id="dlg" aria-labelledby="title" aria-modal="true">
        <h3 id="title" class="title" style="font-size:1rem">Delete the universe?</h3>
        <p class="muted">This action cannot be undone. But also… we'll still ask you again later in another modal, just to be sure.</p>
        <div class="muted" style="display:flex;justify-content:space-between;align-items:center;font-size:.75rem;margin:.25rem 0 .5rem"><span>Press ESC or click backdrop to escape your life choices.</span><span><code>role="dialog" aria-modal</code></span></div>
        <form method="dialog" style="display:flex;justify-content:flex-end;gap:.5rem">
          <button class="btn" value="cancel">Cancel‑ish</button>
          <button class="btn btn-rose" value="confirm">Yes, ship to prod</button>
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
