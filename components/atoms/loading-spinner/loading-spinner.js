import { LitElement, html, nothing } from "lit";

export class PWLoadingSpinner extends LitElement {
    static properties = { size:{type:String,reflect:true},theme:{type:String,reflect:true},label:{type:String} };
    constructor() { super(); this.size="small";this.theme="light";this.label="Loading"; }

    render() { return html`<link rel="stylesheet" href=${new URL("./loading-spinner.css", import.meta.url).href}><span class="spinner" role="img" aria-label=${this.label||"Loading"}></span>`; }
}
customElements.define("pw-loading-spinner", PWLoadingSpinner);
