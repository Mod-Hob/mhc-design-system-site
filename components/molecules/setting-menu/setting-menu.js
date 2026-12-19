import {LitElement,html,nothing} from "lit";
import "../../atoms/setting-menu-row/setting-menu-row.js";
import { styleUrl } from "../../styles.js";
export class PWSettingMenu extends LitElement {
    static properties={theme:{type:String,reflect:true},items:{type:Array},value:{type:String}};
    constructor(){super();this.theme="light";this.value="privacy";this.items=[{"value":"account","label":"Account","icon":"navigation/OpenInNew.svg"},{"value":"security","label":"Password & Security","icon":"story/Shield.svg"},{"value":"notifications","label":"Notifications","icon":"communication/Notifications.svg"},{"value":"privacy","label":"Privacy","icon":"setting/FilterAlt.svg"},{"value":"accessibility","label":"Accessibility","icon":"setting/AccessibleMenu.svg"}];}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/setting-menu", new URL("./setting-menu.css", import.meta.url))}><nav aria-label="Settings" @select=${e=>{e.stopPropagation();this.value=e.detail.value;this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:true,composed:true}));}}>${this.items.map(item=>html`<pw-setting-menu-row .icon=${item.icon} .value=${item.value} .href=${item.href||""} .theme=${this.theme} ?active=${this.value===item.value} ?disabled=${item.disabled}>${item.label}</pw-setting-menu-row>`)}</nav>`;}
}
customElements.define("pw-setting-menu",PWSettingMenu);
