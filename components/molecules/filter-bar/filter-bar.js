import {LitElement,html,nothing} from "lit";
import "../../atoms/avatar/avatar.js";
import { styleUrl } from "../../styles.js";

export class PWFilterBar extends LitElement {
    static properties={theme:{type:String,reflect:true},items:{type:Array},value:{type:String}};
    constructor(){super();this.theme="light";this.items=[{"value":"all","label":"View all"},{"value":"maryam","label":"Maryam","avatar":true},{"value":"emily","label":"Emily","avatar":true},{"value":"matt","label":"Matt","avatar":true}];this.value="all";}
    choose(value){this.value=value;this.dispatchEvent(new CustomEvent("change",{detail:{value},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/filter-bar", new URL("./filter-bar.css", import.meta.url))}><div class="bar" role="group" aria-label="Filter by host">${this.items.map(o=>html`<button type="button" aria-pressed=${String(o.value===this.value)} ?disabled=${o.disabled} @click=${()=>this.choose(o.value)}>${o.avatar||o.src?html`<pw-avatar size="small" .variant=${o.src?"photo":"placeholder"} .src=${o.src||""} aria-hidden="true"></pw-avatar>`:nothing}${o.label}</button>`)}</div>`;}
}
customElements.define("pw-filter-bar",PWFilterBar);
