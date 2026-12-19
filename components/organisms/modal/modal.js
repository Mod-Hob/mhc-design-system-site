import { LitElement, html } from "lit";
import "../../molecules/modal-header/modal-header.js";
import { styleUrl } from "../../styles.js";

// Figma Organisms > Modals & Dialogs (4903:73548): warm white card, gold frame, ModalHeader, gold divider,
// the message, then the actions. variant="danger" (DeleteAccountModal) frames it in rose.
// Body goes in the default slot, buttons in slot="actions". show()/showModal() open it; close() closes it.
export class PWModal extends LitElement {
    static properties = { heading:{type:String}, subtitle:{type:String}, icon:{type:String}, variant:{type:String,reflect:true}, stack:{type:Boolean,reflect:true} };
    constructor(){ super(); this.heading=""; this.subtitle=""; this.icon="status/Info.svg"; this.variant="default"; this.stack=false; }
    get dialog(){ return this.renderRoot?.querySelector("dialog"); }
    async showModal(){ await this.updateComplete; if(!this.dialog.open) this.dialog.showModal(); }
    show(){ return this.showModal(); }
    close(){ this.dialog?.close(); }
    get open(){ return !!this.dialog?.open; }
    onClose(){ this.dispatchEvent(new CustomEvent("close",{bubbles:true,composed:true})); }
    onClick(e){ if(e.target===this.dialog) this.close(); } // a click on the backdrop
    render(){ return html`<link rel="stylesheet" href=${styleUrl("organisms/modal", new URL("./modal.css", import.meta.url))}>
        <dialog aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}><div class="card">
            <pw-modal-header .title=${this.heading} .icon=${this.icon}>${this.subtitle}</pw-modal-header>
            <hr>
            <div class="body"><slot></slot></div>
            <div class="actions"><slot name="actions"></slot></div>
        </div></dialog>`; }
}
customElements.define("pw-modal", PWModal);
