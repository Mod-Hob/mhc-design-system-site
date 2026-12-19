import {LitElement,html,nothing} from "lit";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";
export class PWCtaButtonGroup extends LitElement {
    static properties={theme:{type:String,reflect:true},primaryText:{type:String,attribute:"primary-text"},secondaryText:{type:String,attribute:"secondary-text"},primaryHref:{type:String},secondaryHref:{type:String}};
    constructor(){super();this.theme="light";this.primaryText="Start Your First Story";this.secondaryText=`Explore ${document.documentElement.dataset.brand||"PlotWeaver"}`;this.primaryHref="";this.secondaryHref="";}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/cta-button-group", new URL("./cta-button-group.css", import.meta.url))}><div class="actions"><pw-button variant="primary" .href=${this.primaryHref||null} @click=${()=>this.emit("primary")}>${this.primaryText}</pw-button><pw-button variant="secondary" .href=${this.secondaryHref||null} @click=${()=>this.emit("secondary")}>${this.secondaryText}</pw-button></div>`;}
}
customElements.define("pw-cta-button-group",PWCtaButtonGroup);
