import {LitElement,html,nothing} from "lit";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";
export class PWReportFeedback extends LitElement {
    static properties={theme:{type:String,reflect:true},size:{type:String,reflect:true},bugHref:{type:String},feedbackHref:{type:String}};
    constructor(){super();this.theme="light";this.size="desktop";this.bugHref="";this.feedbackHref="";}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/report-feedback", new URL("./report-feedback.css", import.meta.url))}><section><h2>Tell us about your experience</h2><div class="actions"><pw-button variant="secondary" .href=${this.bugHref||null} @click=${()=>this.emit("report-bug")}>Report a Bug</pw-button><pw-button variant="primary" .href=${this.feedbackHref||null} @click=${()=>this.emit("share-feedback")}>Share Feedback</pw-button></div></section>`;}
}
customElements.define("pw-report-feedback",PWReportFeedback);
