import {LitElement,html,nothing} from "lit";
import "../icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWSettingMenuRow extends LitElement {
    static properties={icon:{type:String},href:{type:String},active:{type:Boolean,reflect:true},disabled:{type:Boolean,reflect:true},theme:{type:String,reflect:true},value:{type:String}};
    constructor(){super();this.icon="navigation/OpenInNew.svg";this.href="";this.active=false;this.disabled=false;this.theme="light";this.value="";}
    focus(options){this.renderRoot.querySelector("button,a")?.focus(options);}
    select(){if(!this.disabled)this.dispatchEvent(new CustomEvent("select",{detail:{value:this.value},bubbles:true,composed:true}));}
    render(){const content=html`${this.icon?html`<pw-icon name=${this.icon} size="large" color="currentColor"></pw-icon>`:nothing}<span><slot></slot></span>`;
        return html`<link rel="stylesheet" href=${styleUrl("atoms/setting-menu-row", new URL("./setting-menu-row.css", import.meta.url))}>
            ${this.href&&!this.disabled?html`<a class="setting-row" href=${this.href} aria-current=${this.active?"page":nothing}>${content}</a>`:
            html`<button class="setting-row" type="button" aria-pressed=${String(this.active)} ?disabled=${this.disabled} @click=${()=>this.select()}>${content}</button>`}`;}
}
customElements.define("pw-setting-menu-row",PWSettingMenuRow);
