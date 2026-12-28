import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

// Molecule: where this page sits (Pods › PlotWeaver › Sites). items: [{label, href}] from the top down; the last one is
// this page and needs no href. In a narrow space only the page above shows, as a way back. For numbered steps in a
// set-up, use pw-breadcrumbs.
export class PWTrail extends LitElement {
    static properties={items:{type:Array},label:{type:String}};
    constructor(){super();this.items=[];this.label="You are here";}
    render(){const last=this.items.length-1;return html`<link rel="stylesheet" href=${styleUrl("molecules/trail", new URL("./trail.css", import.meta.url))}>
        <nav aria-label=${this.label}><ol>${this.items.map((s,i)=>html`<li class=${i===last-1?"up":nothing}>${i?html`<pw-icon class="sep" name="navigation/ChevronRight.svg" size="small" color="currentColor"></pw-icon>`:nothing}${i===last-1?html`<pw-icon class="back" name="navigation/ArrowBack.svg" size="small" color="currentColor"></pw-icon>`:nothing}${
            i===last||!s.href?html`<span aria-current=${i===last?"page":nothing}>${s.label}</span>`:html`<a href=${s.href}>${s.label}</a>`}</li>`)}</ol></nav>`;}
}
customElements.define("pw-trail",PWTrail);
