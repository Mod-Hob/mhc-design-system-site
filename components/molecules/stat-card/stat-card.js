import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Molecule: a single figure with a label and an optional hint, e.g. "Quarter EP balance / 42 EP / Confirmed".
// tone="attention" adds a thick left edge for figures that need someone to act.
export class PWStatCard extends LitElement {
    static properties={label:{type:String},value:{type:String},hint:{type:String},tone:{type:String,reflect:true}};
    constructor(){super();this.label="";this.value="";this.hint="";this.tone="";}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/stat-card", new URL("./stat-card.css", import.meta.url))}><div class="card"><p class="label">${this.label}</p><p class="value">${this.value}</p>${this.hint?html`<p class="hint">${this.hint}</p>`:nothing}<slot></slot></div>`;}
}
customElements.define("pw-stat-card",PWStatCard);
