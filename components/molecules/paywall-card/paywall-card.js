import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

export class PWPaywallCard extends LitElement {
    static properties={theme:{type:String,reflect:true},title:{type:String},subscribeHref:{type:String},signInHref:{type:String}};
    constructor(){super();this.theme="light";this.title="This post is for paid subscribers";this.subscribeHref="";this.signInHref="";}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/paywall-card", new URL("./paywall-card.css", import.meta.url))}><section><header><pw-icon name="status/Lock.svg" color="var(--color-secondary)"></pw-icon><h2>${this.title}</h2></header><p><slot></slot></p><pw-button variant="primary" .href=${this.subscribeHref||null} @click=${()=>this.emit("subscribe")}>Subscribe to Unlock</pw-button><p>Already a subscriber? ${this.signInHref?html`<a href=${this.signInHref}>Sign in</a>`:html`<button class="link" type="button" @click=${()=>this.emit("sign-in")}>Sign in</button>`}</p></section>`;}
}
customElements.define("pw-paywall-card",PWPaywallCard);
