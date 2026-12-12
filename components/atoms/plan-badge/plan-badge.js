import { LitElement, html, nothing } from "lit";

export class PWPlanBadge extends LitElement {
    static properties = { tier:{type:String},label:{type:String},size:{type:String,reflect:true},theme:{type:String,reflect:true} };
    constructor() { super(); this.tier="Starter";this.label="Plan";this.size="regular";this.theme="light"; }

    render() { return html`<link rel="stylesheet" href=${new URL("./plan-badge.css", import.meta.url).href}><span class="plan"><span class="tier">${this.tier}</span><small>${this.label}</small></span>`; }
}
customElements.define("pw-plan-badge", PWPlanBadge);
