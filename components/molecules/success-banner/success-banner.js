import {LitElement,html,nothing} from "lit";
import "../../atoms/success-icon/success-icon.js";
export class PWSuccessBanner extends LitElement {
    static properties={theme:{type:String,reflect:true},title:{type:String}};
    constructor(){super();this.theme="light";this.title="Well Done, BigWeaver!";}

    render(){return html`<link rel="stylesheet" href=${new URL("./success-banner.css", import.meta.url).href}><div class="banner" role="status"><pw-success-icon></pw-success-icon><div><p class="title">${this.title}</p><p><slot></slot></p></div></div>`;}
}
customElements.define("pw-success-banner",PWSuccessBanner);
