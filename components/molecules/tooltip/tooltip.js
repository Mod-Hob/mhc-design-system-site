import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";
export class PWTooltip extends LitElement {
    static properties={theme:{type:String,reflect:true},text:{type:String},heading:{type:String},src:{type:String},alt:{type:String},href:{type:String},placement:{type:String,reflect:true},tone:{type:String,reflect:true},variant:{type:String,reflect:true},open:{state:true},dismissed:{state:true}};
    constructor(){super();this.theme="light";this.text="";this.heading="";this.src="";this.alt="";this.href="";this.placement="top";this.tone="default";this.variant="short";this.open=false;this.dismissed=false;}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/tooltip", new URL("./tooltip.css", import.meta.url))}><span class="tip" ?data-dismissed=${this.dismissed} @mouseenter=${()=>this.dismissed=false} @mouseleave=${()=>this.dismissed=false} @focusin=${()=>this.dismissed=false} @keydown=${e=>{if(e.key==="Escape"){e.preventDefault();this.open=false;this.renderRoot.querySelector("button")?.focus();this.dismissed=true;}}} @focusout=${e=>{if(!e.currentTarget.contains(e.relatedTarget))this.open=false;}}><button type="button" aria-label="More information" aria-describedby=${this.variant==="rich"?nothing:"tip-panel"} aria-expanded=${this.variant==="rich"?String(this.open):nothing} @click=${()=>{this.dismissed=false;this.open=!this.open;}}><pw-icon name="status/Info.svg" color="currentColor"></pw-icon></button><span id="tip-panel" class="panel" role=${this.variant==="rich"?"region":"tooltip"} ?data-open=${this.open}>${this.variant==="rich"?html`${this.src?html`<img src=${this.src} alt=${this.alt}>`:nothing}<strong>${this.heading}</strong>`:nothing}<span>${this.text}<slot></slot></span>${this.variant==="rich"&&this.href?html`<pw-button variant="text" size="small" .href=${this.href} trailing-icon="navigation/ArrowForward.svg">Find out more</pw-button>`:nothing}</span></span>`;}
}
customElements.define("pw-tooltip",PWTooltip);
