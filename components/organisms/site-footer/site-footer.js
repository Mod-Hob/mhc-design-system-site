import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Organism: the footer of a site or app: logo on the left, links on the right. links: [{label, href}].
// logo-dark is shown instead of logo on dark themes (set --logo-on-dark: block in the theme).
export class PWSiteFooter extends LitElement {
    static properties={logo:{type:String},logoDark:{type:String,attribute:"logo-dark"},logoAlt:{type:String,attribute:"logo-alt"},links:{type:Array},label:{type:String}};
    constructor(){super();this.logo="";this.logoDark="";this.logoAlt="";this.links=[];this.label="Site";}
    render(){return html`<link rel="stylesheet" href=${styleUrl("organisms/site-footer", new URL("./site-footer.css", import.meta.url))}><div class="foot">
        <div class="logo">${this.logo?html`<img class="on-light" src=${this.logo} alt=${this.logoAlt}>`:nothing}${this.logoDark?html`<img class="on-dark" src=${this.logoDark} alt=${this.logoAlt}>`:nothing}<slot name="logo"></slot></div>
        ${this.links.length?html`<nav aria-label=${this.label}><ul>${this.links.map(l=>html`<li><a href=${l.href}>${l.label}</a></li>`)}</ul></nav>`:nothing}<slot></slot></div>`;}
}
customElements.define("pw-site-footer",PWSiteFooter);
