import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWTimeSlotCell extends LitElement {
    static properties = { last:{type:Boolean,reflect:true} };
    constructor() { super(); this.last=false; }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/time-slot-cell", new URL("./time-slot-cell.css", import.meta.url))}><div class="cell"><slot></slot></div>`; }
}
customElements.define("pw-time-slot-cell", PWTimeSlotCell);
