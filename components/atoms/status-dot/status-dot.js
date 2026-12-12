import { LitElement, html, nothing } from "lit";

export class PWStatusDot extends LitElement {
    static properties = { state:{type:String,reflect:true},label:{type:String} };
    constructor() { super(); this.state="offline";this.label=""; }

    render() { return html`<link rel="stylesheet" href=${new URL("./status-dot.css", import.meta.url).href}><span class="dot" role="img" aria-label=${this.label||({online:"Online",offline:"Offline",unread:"Unread",read:"Read"}[this.state]||"Offline")}></span>`; }
}
customElements.define("pw-status-dot", PWStatusDot);
