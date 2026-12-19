import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Molecule: a boxed note with a coloured left edge, e.g. "One contribution needs your attention".
// tone: "attention" (default), "danger" (an error or a deadline) or "plain" (a quiet framed note).
// role="note" by default; set role="status" or "alert" where the note appears after an action.
export class PWNotice extends LitElement {
    static properties={heading:{type:String},tone:{type:String,reflect:true},role:{type:String}};
    constructor(){super();this.heading="";this.tone="attention";this.role="note";}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/notice", new URL("./notice.css", import.meta.url))}><div class="box" role=${this.role||nothing}>${this.heading?html`<strong>${this.heading}</strong>`:nothing}<div class="text"><slot></slot></div></div>`;}
}
customElements.define("pw-notice",PWNotice);
