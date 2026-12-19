import {LitElement,html,nothing} from "lit";
import "../../atoms/plan-badge/plan-badge.js";
import "../credit-counter/credit-counter.js";
import { styleUrl } from "../../styles.js";
export class PWPlanInfo extends LitElement {
    static properties={theme:{type:String,reflect:true},tier:{type:String},credits:{type:Number},state:{type:String,reflect:true}};
    constructor(){super();this.theme="light";this.tier="Starter";this.credits=0;this.state="purchased";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/plan-info", new URL("./plan-info.css", import.meta.url))}><div class="plan"><pw-plan-badge .theme=${this.theme} .tier=${this.tier} size="compact"></pw-plan-badge><pw-credit-counter .theme=${this.theme} .state=${this.state} .value=${this.credits} size="compact"></pw-credit-counter></div>`;}
}
customElements.define("pw-plan-info",PWPlanInfo);
