import { LitElement, html, nothing } from "lit";

export class PWTimeSlotCell extends LitElement {
    static properties = { last:{type:Boolean,reflect:true} };
    constructor() { super(); this.last=false; }

    render() { return html`<link rel="stylesheet" href=${new URL("./time-slot-cell.css", import.meta.url).href}><div class="cell"><slot></slot></div>`; }
}
customElements.define("pw-time-slot-cell", PWTimeSlotCell);
