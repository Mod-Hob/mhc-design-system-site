import {LitElement,html,nothing} from "lit";
import "../../atoms/text-field/text-field.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";
export class PWMailingList extends LitElement {
    static properties={theme:{type:String,reflect:true},state:{type:String,reflect:true},message:{type:String}};
    constructor(){super();this.theme="light";this.state="default";this.message="";}
    submit(e){e.preventDefault();if(this.state==="submitting")return;const form=e.currentTarget;const email=form.querySelector("pw-text-field");if(!email?.reportValidity())return;this.dispatchEvent(new CustomEvent("subscribe",{detail:{email:email.value},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/mailing-list", new URL("./mailing-list.css", import.meta.url))}>${this.state==="signed-up"?html`<div class="mail" role="status"><h2>You're In!</h2><p>Thanks for subscribing. Check your inbox for a confirmation.</p></div>`:html`<form class="mail" @submit=${e=>this.submit(e)} aria-busy=${String(this.state==="submitting")}><h2>Stay in the Loop</h2><p>Get notified about new events and game updates.</p><div class="fields"><pw-text-field name="email" type="email" aria-label="Email address" autocomplete="email" placeholder="your@email.com" required ?disabled=${this.state==="submitting"}></pw-text-field><pw-button type="submit" size="small" ?disabled=${this.state==="submitting"}>${this.state==="submitting"?"Submitting…":"Subscribe"}</pw-button></div>${this.message?html`<p class="message" role="status">${this.message}</p>`:nothing}</form>`}`;}
}
customElements.define("pw-mailing-list",PWMailingList);
