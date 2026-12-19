import { LitElement, html } from "lit";
import "../brand-hero-block/brand-hero-block.js";
import "../../molecules/feature-benefit-list/feature-benefit-list.js";
import { styleUrl } from "../../styles.js";

export class PWAuthWelcomePanel extends LitElement {
    static properties={theme:{type:String,reflect:true},size:{type:String,reflect:true},heading:{type:String},lead:{type:String},benefits:{type:Array},items:{type:Array}};
    constructor(){super();this.theme="dark";this.size="auto";this.heading="Welcome!";this.lead="We’re thrilled you’re here.";this.benefits=[];this.items=[{icon:"user/Diversity3.svg",label:"1–4 Players or Teams"},{icon:"user/Person.svg",label:"14+"},{icon:"setting/Schedule.svg",label:"1–2 Hours"}];}
    render(){return html`<link rel="stylesheet" href=${styleUrl("organisms/auth-welcome-panel", new URL("./auth-welcome-panel.css", import.meta.url))}>
        <section class="welcome">
            <pw-brand-hero-block .theme=${this.theme} .size=${this.size} .items=${this.items}></pw-brand-hero-block>
            <h2>${this.heading}</h2><p class="lead">${this.lead}</p>
            <pw-feature-benefit-list .theme=${this.theme} .items=${this.benefits}></pw-feature-benefit-list>
            <slot></slot>
        </section>`;}
}
customElements.define("pw-auth-welcome-panel",PWAuthWelcomePanel);
