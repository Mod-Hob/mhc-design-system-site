import {LitElement,html,nothing} from "lit";
import "../../atoms/time-slot-cell/time-slot-cell.js";
import { styleUrl } from "../../styles.js";

export class PWDaySlot extends LitElement {
    static properties={theme:{type:String,reflect:true},cells:{type:Array},label:{type:String}};
    constructor(){super();this.theme="light";this.cells=["","","","","","",""];this.label="Calendar availability";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/day-slot", new URL("./day-slot.css", import.meta.url))}><table aria-label=${this.label}><tbody><tr>${this.cells.map((cell,i)=>html`<td><pw-time-slot-cell ?last=${i===this.cells.length-1}>${cell}</pw-time-slot-cell></td>`)}</tr></tbody></table>`;}
}
customElements.define("pw-day-slot",PWDaySlot);
