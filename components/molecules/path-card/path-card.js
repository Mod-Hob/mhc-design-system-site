import {LitElement,html,nothing} from "lit";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

export class PWPathCard extends LitElement {
    static properties={theme:{type:String,reflect:true},title:{type:String},editHref:{type:String},previewHref:{type:String}};
    constructor(){super();this.theme="light";this.title="Ready to share it with the world";this.editHref="";this.previewHref="";}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/path-card", new URL("./path-card.css", import.meta.url))}><section><header><h2>${this.title}</h2><p><slot></slot></p></header><div class="actions"><pw-button variant="secondary" .href=${this.editHref||null} @click=${()=>this.emit("edit")}>Edit before Sharing</pw-button><pw-button variant="primary" .href=${this.previewHref||null} @click=${()=>this.emit("preview")}>Preview and Share</pw-button></div></section>`;}
}
customElements.define("pw-path-card",PWPathCard);
