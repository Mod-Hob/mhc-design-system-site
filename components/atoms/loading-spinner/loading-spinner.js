import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWLoadingSpinner extends LitElement {
    static properties = { size:{type:String,reflect:true},theme:{type:String,reflect:true},label:{type:String} };
    constructor() { super(); this.size="small";this.theme="light";this.label="Loading"; }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/loading-spinner", new URL("./loading-spinner.css", import.meta.url))}><span class="spinner" role="img" aria-label=${this.label||"Loading"}></span>`; }
}
customElements.define("pw-loading-spinner", PWLoadingSpinner);
