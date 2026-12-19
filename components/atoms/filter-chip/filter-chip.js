import {LitElement,html} from "lit";
import { styleUrl } from "../../styles.js";
export class PWFilterChip extends LitElement {
    static properties={selected:{type:Boolean,reflect:true},disabled:{type:Boolean,reflect:true},theme:{type:String,reflect:true},value:{type:String}};
    constructor(){super();this.selected=false;this.disabled=false;this.theme="light";this.value="";}
    focus(options){this.renderRoot.querySelector("button")?.focus(options);}
    select(){if(this.disabled)return;this.selected=!this.selected;this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value,selected:this.selected},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("atoms/filter-chip", new URL("./filter-chip.css", import.meta.url))}>
        <button class="chip" type="button" aria-pressed=${String(this.selected)} ?disabled=${this.disabled} @click=${()=>this.select()}><slot></slot></button>`;}
}
customElements.define("pw-filter-chip",PWFilterChip);
