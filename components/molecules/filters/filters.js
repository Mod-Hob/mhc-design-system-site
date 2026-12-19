import {LitElement,html,nothing} from "lit";
import "../../atoms/filter-chip/filter-chip.js";
import { styleUrl } from "../../styles.js";

export class PWFilters extends LitElement {
    static properties={theme:{type:String,reflect:true},items:{type:Array},selected:{type:Array}};
    constructor(){super();this.theme="light";this.items=[{"value":"all","label":"View all"},{"value":"one","label":"Category one"},{"value":"two","label":"Category two"},{"value":"three","label":"Category three"},{"value":"four","label":"Category four"}];this.selected=["all"];}
    changeFilter(e){if(e.target.localName!=="pw-filter-chip")return;e.stopPropagation();const {value,selected}=e.detail;let next=value==="all"?["all"]:this.selected.filter(v=>v!=="all"&&v!==value);if(value!=="all"&&selected)next.push(value);this.selected=next.length?next:["all"];for(const chip of this.renderRoot.querySelectorAll("pw-filter-chip"))chip.selected=this.selected.includes(chip.value);this.dispatchEvent(new CustomEvent("change",{detail:{selected:[...this.selected]},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/filters", new URL("./filters.css", import.meta.url))}><div class="filters" role="group" aria-label="Filter by category" @change=${e=>this.changeFilter(e)}>${this.items.map(o=>html`<pw-filter-chip .theme=${this.theme} .value=${o.value} ?selected=${this.selected.includes(o.value)} ?disabled=${o.disabled}>${o.label}</pw-filter-chip>`)}</div>`;}
}
customElements.define("pw-filters",PWFilters);
