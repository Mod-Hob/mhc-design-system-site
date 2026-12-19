import { LitElement, html } from "lit";
import "../../atoms/text-field/text-field.js";
import "../../atoms/icon/icon.js";
import "../../molecules/view-options/view-options.js";
import { styleUrl } from "../../styles.js";

// Figma Organisms > Navigation & Layout > PastSessionsHeader (5068:26240): heading, search, sort, Cards/Row.
// The summary line (stories completed, saves left, Upgrade Plan) goes in the default slot.
// Fires "change" with detail {q, sort, view} when the visitor searches, sorts or switches the view.
export class PWPastSessionsHeader extends LitElement {
    static properties = { heading:{type:String}, q:{type:String}, sort:{type:String}, view:{type:String},
        searchLabel:{type:String,attribute:"search-label"}, sortLabel:{type:String,attribute:"sort-label"}, sorts:{type:Array}, views:{type:Array} };
    constructor(){ super(); this.heading="Past Sessions"; this.q=""; this.sort="newest"; this.view="cards"; this.searchLabel="Search"; this.sortLabel="Sort";
        this.sorts=[{value:"newest",label:"Newest"},{value:"oldest",label:"Oldest"}]; this.views=[{value:"cards",label:"Cards"},{value:"row",label:"Row"}]; }
    fire(){ this.dispatchEvent(new CustomEvent("change",{detail:{q:this.q,sort:this.sort,view:this.view},bubbles:true,composed:true})); }
    onSearch(e){ if(e.key==="Enter"){ e.preventDefault(); this.q=e.target.closest("pw-text-field").value; this.fire(); } }
    render(){ return html`<link rel="stylesheet" href=${styleUrl("organisms/past-sessions-header", new URL("./past-sessions-header.css", import.meta.url))}>
        <div class="bar">
            <h2>${this.heading}</h2>
            <pw-text-field class="search" type="search" prefix-icon="navigation/Search.svg" .value=${this.q} placeholder=${this.searchLabel} aria-label=${this.searchLabel}
                @keydown=${this.onSearch} @change=${e=>{ this.q=e.target.value; this.fire(); }}></pw-text-field>
            <label class="sort"><pw-icon name="actions/Sort.svg" size="small" color="var(--color-secondary)"></pw-icon><span class="visually-hidden">${this.sortLabel}</span>
                <select .value=${this.sort} @change=${e=>{ this.sort=e.target.value; this.fire(); }}>${this.sorts.map(s=>html`<option value=${s.value} ?selected=${s.value===this.sort}>${s.label}</option>`)}</select></label>
            <pw-view-options .options=${this.views} .value=${this.view} @change=${e=>{ e.stopPropagation(); this.view=e.detail.value; this.fire(); }}></pw-view-options>
        </div>
        <div class="summary"><slot></slot></div>`; }
}
customElements.define("pw-past-sessions-header", PWPastSessionsHeader);
