import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWModalHeader extends LitElement {
    static properties={theme:{type:String,reflect:true},title:{type:String},icon:{type:String}};
    constructor(){super();this.theme="light";this.title="";this.icon="status/Info.svg";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/modal-header", new URL("./modal-header.css", import.meta.url))}><header><span class="plate"><pw-icon .name=${this.icon} color="var(--color-standards-background)"></pw-icon></span><div><h2>${this.title}</h2><p><slot></slot></p></div></header>`;}
}
customElements.define("pw-modal-header",PWModalHeader);
