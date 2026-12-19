import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Organism: a table in the brand style, with a coloured head row, striped rows and a framed edge.
// columns: [{key, label, align?: "right", render?: (row, index) => template}]; rows: plain objects.
// row.total marks a totals row. caption is read by screen readers. selectable makes rows clickable and fires
// "row-select" with {index, row}; keyboard users press Enter or Space on a focused row.
export class PWDataTable extends LitElement {
    static properties={columns:{type:Array},rows:{type:Array},caption:{type:String},empty:{type:String},selectable:{type:Boolean,reflect:true},selectedIndex:{type:Number,attribute:"selected-index"}};
    constructor(){super();this.columns=[];this.rows=[];this.caption="";this.empty="Nothing to show.";this.selectable=false;this.selectedIndex=-1;}
    select(index){if(!this.selectable)return;this.dispatchEvent(new CustomEvent("row-select",{detail:{index,row:this.rows[index]},bubbles:true,composed:true}));}
    onKey(event,index){if(event.key==="Enter"||event.key===" "){event.preventDefault();this.select(index);}}
    render(){
        const css=html`<link rel="stylesheet" href=${styleUrl("organisms/data-table", new URL("./data-table.css", import.meta.url))}>`;
        if(!this.rows?.length)return html`${css}<div class="wrap"><p class="empty">${this.empty}</p></div>`;
        return html`${css}<div class="wrap"><table>${this.caption?html`<caption>${this.caption}</caption>`:nothing}
        <thead><tr>${this.columns.map(c=>html`<th scope="col" class=${c.align==="right"?"right":""}>${c.label}</th>`)}</tr></thead>
        <tbody>${this.rows.map((row,i)=>html`<tr class=${row.total?"total":""} aria-selected=${this.selectable?String(i===this.selectedIndex):nothing}
            tabindex=${this.selectable?"0":nothing} @click=${()=>this.select(i)} @keydown=${e=>this.onKey(e,i)}>
            ${this.columns.map(c=>html`<td class=${c.align==="right"?"right":""}>${c.render?c.render(row,i):(row[c.key]??"")}</td>`)}</tr>`)}</tbody></table></div>`;}
}
customElements.define("pw-data-table",PWDataTable);
