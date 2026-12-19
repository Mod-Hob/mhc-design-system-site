import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Organism: the bar across the top of a site or app: logo, an optional app title, the main links and a place for
// actions such as Sign in or Log out (slot="actions"). links: [{label, href, current?}].
// On narrow screens the links fold behind a Menu button. Put it inside the page's <header> landmark.
export class PWSiteHeader extends LitElement {
    static properties={logo:{type:String},logoAlt:{type:String,attribute:"logo-alt"},home:{type:String},appTitle:{type:String,attribute:"app-title"},links:{type:Array},label:{type:String},open:{type:Boolean,state:true}};
    constructor(){super();this.logo="";this.logoAlt="";this.home="/";this.appTitle="";this.links=[];this.label="Main";this.open=false;}
    render(){return html`<link rel="stylesheet" href=${styleUrl("organisms/site-header", new URL("./site-header.css", import.meta.url))}><div class="bar">
        <a class="brand" href=${this.home}>${this.logo?html`<img src=${this.logo} alt=${this.logoAlt}>`:html`<slot name="logo"></slot>`}</a>
        ${this.appTitle?html`<span class="title">${this.appTitle}</span>`:nothing}
        <button class="menu" type="button" aria-expanded=${String(this.open)} aria-controls="links" @click=${()=>this.open=!this.open}>Menu</button>
        <div class="links" id="links" ?data-open=${this.open}>
            ${this.links.length?html`<nav aria-label=${this.label}><ul>${this.links.map(l=>html`<li><a href=${l.href} aria-current=${l.current?"page":nothing}>${l.label}</a></li>`)}</ul></nav>`:nothing}
            <div class="actions"><slot name="actions"></slot></div>
        </div></div>`;}
}
customElements.define("pw-site-header",PWSiteHeader);
