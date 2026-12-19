import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWBreadcrumbs extends LitElement {
    static properties={theme:{type:String,reflect:true},steps:{type:Array},current:{type:Number},label:{type:String}};
    constructor(){super();this.theme="light";this.steps=[];this.current=1;this.label="Setup progress";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/breadcrumbs", new URL("./breadcrumbs.css", import.meta.url))}><nav aria-label=${this.label}><ol>${this.steps.map((s,i)=>html`<li aria-current=${i+1===this.current?"step":nothing}>${i?html`<pw-icon name="navigation/ChevronRight.svg" size="small" color="currentColor"></pw-icon>`:nothing}<span>${i+1}. ${typeof s==="string"?s:s.label}</span></li>`)}</ol></nav>`;}
}
customElements.define("pw-breadcrumbs",PWBreadcrumbs);
