import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWStepLabel extends LitElement {
    static properties = { size:{type:String,reflect:true},number:{type:String},theme:{type:String,reflect:true} };
    constructor() { super(); this.size="small";this.number="1";this.theme="light"; }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/step-label", new URL("./step-label.css", import.meta.url))}><span class="step"><span class="number">${this.number}</span><span><slot></slot></span></span>`; }
}
customElements.define("pw-step-label", PWStepLabel);
