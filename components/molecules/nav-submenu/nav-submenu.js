import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

// Molecule: a button that opens a short list of links under it, for the second level of a menu.
// items: [{label, href, current?, external?}]. Anything else (a sign-out form, say) goes in the slot, under the list.
// It is a plain list of links behind a button (the WAI-ARIA "disclosure" pattern), not role="menu", so Tab works as
// people expect. It opens on click, never on hover. Escape closes it and returns to the button; the arrow keys, Home
// and End move through the links. fold: the list opens in place, for menus that are already in a column on a phone.
// compact: on a phone only the icon shows; the label is still there for screen readers.
export class PWNavSubmenu extends LitElement {
    static properties={label:{type:String},hint:{type:String},icon:{type:String},items:{type:Array},current:{type:Boolean,reflect:true},open:{type:Boolean,reflect:true},fold:{type:Boolean,reflect:true},align:{type:String,reflect:true},compact:{type:Boolean,reflect:true},newTab:{type:String,attribute:"new-tab-label"}};
    constructor(){super();this.label="";this.hint="";this.icon="";this.items=[];this.current=false;this.open=false;this.fold=false;this.align="start";this.compact=false;this.newTab="opens in a new tab";
        this.outside=e=>{if(this.open&&!this.fold&&!e.composedPath().includes(this))this.open=false;};}
    connectedCallback(){super.connectedCallback();document.addEventListener("pointerdown",this.outside);}
    disconnectedCallback(){document.removeEventListener("pointerdown",this.outside);super.disconnectedCallback();}
    get button(){return this.renderRoot.querySelector("button");}
    get links(){return [...this.renderRoot.querySelectorAll(".panel a")];}
    focus(options){this.button?.focus(options);}
    async show(){this.open=true;await this.updateComplete;this.links[0]?.focus();}
    keys(e){
        if(e.key==="Escape"&&this.open){e.stopPropagation();this.open=false;this.button.focus();return;}
        const onButton=e.composedPath()[0]===this.button;
        if(onButton&&e.key==="ArrowDown"){e.preventDefault();this.show();return;}
        const links=this.links,at=links.indexOf(e.composedPath()[0]);
        if(at<0)return;
        const to={ArrowDown:(at+1)%links.length,ArrowUp:(at-1+links.length)%links.length,Home:0,End:links.length-1}[e.key];
        if(to!==undefined){e.preventDefault();links[to].focus();}
    }
    left(e){if(!this.fold&&this.open&&e.relatedTarget&&!this.contains(e.relatedTarget)&&!this.renderRoot.contains(e.relatedTarget))this.open=false;}
    render(){
        const here=this.current||this.items.some(i=>i.current);
        return html`<link rel="stylesheet" href=${styleUrl("molecules/nav-submenu", new URL("./nav-submenu.css", import.meta.url))}>
        <div class="submenu" @keydown=${this.keys} @focusout=${this.left}>
            <button type="button" aria-expanded=${String(this.open)} aria-controls="panel" aria-current=${here?"true":nothing} @click=${()=>this.open=!this.open}>
                ${this.icon?html`<pw-icon .name=${this.icon} color="currentColor"></pw-icon>`:nothing}<span class="label">${this.label}</span>${this.hint?html`<span class="sr"> ${this.hint}</span>`:nothing}
                <pw-icon class="arrow" name="navigation/ChevronDown.svg" size="small" color="currentColor"></pw-icon></button>
            <div class="panel" id="panel" ?hidden=${!this.open}>
                ${this.items.length?html`<ul>${this.items.map(i=>html`<li><a href=${i.href} aria-current=${i.current?"page":nothing} lang=${i.lang||nothing}
                    target=${i.external?"_blank":nothing} rel=${i.external?"noopener":nothing}>${i.label}${i.external?html`<span aria-hidden="true"> ↗</span><span class="sr"> (${this.newTab})</span>`:nothing}</a></li>`)}</ul>`:nothing}
                <slot></slot></div>
        </div>`;}
}
customElements.define("pw-nav-submenu",PWNavSubmenu);
