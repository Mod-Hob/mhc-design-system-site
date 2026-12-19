import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWLoaderStatus extends LitElement {
    static properties = { state:{type:String,reflect:true},theme:{type:String,reflect:true} };
    constructor() { super(); this.state="loading";this.theme="light"; }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/loader-status", new URL("./loader-status.css", import.meta.url))}><span class="status" role="status"><slot>${({loading:"Loading...",success:"Complete",error:"Error occurred"}[this.state]||"Loading...")}</slot></span>`; }
}
customElements.define("pw-loader-status", PWLoaderStatus);
