import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

export class PWCopyBlock extends LitElement {
    static properties={theme:{type:String,reflect:true},title:{type:String},heading:{type:String,reflect:true},align:{type:String,reflect:true},size:{type:String,reflect:true}};
    constructor(){super();this.theme="light";this.title="Header";this.heading="h2";this.align="start";this.size="default";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/copy-block", new URL("./copy-block.css", import.meta.url))}><section><h2>${this.title}</h2><p><slot></slot></p></section>`;}
}
customElements.define("pw-copy-block",PWCopyBlock);
