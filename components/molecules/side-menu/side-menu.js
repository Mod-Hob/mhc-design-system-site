import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Molecule: the side menu of an app, grouped in sections.
// sections: [{heading?, items: [{label, href, current?, external?}]}]. The current page is filled; external links
// open in a new tab and say so to screen readers.
export class PWSideMenu extends LitElement {
    static properties={sections:{type:Array},label:{type:String}};
    constructor(){super();this.sections=[];this.label="Menu";}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/side-menu", new URL("./side-menu.css", import.meta.url))}><nav aria-label=${this.label}>
        ${this.sections.map((s,i)=>html`<section>${s.heading?html`<h2 id=${"side-menu-"+i}>${s.heading}</h2>`:nothing}
        <ul aria-labelledby=${s.heading?"side-menu-"+i:nothing}>${s.items.map(item=>html`<li><a href=${item.href} aria-current=${item.current?"page":nothing}
            target=${item.external?"_blank":nothing} rel=${item.external?"noopener":nothing}>${item.label}${item.external?html`<span class="ext" aria-hidden="true"> ↗</span><span class="sr"> (opens in a new tab)</span>`:nothing}</a></li>`)}</ul></section>`)}
        <slot></slot></nav>`;}
}
customElements.define("pw-side-menu",PWSideMenu);
