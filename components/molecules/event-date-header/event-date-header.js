import {LitElement,html,nothing} from "lit";
import "../timezone-selector/timezone-selector.js";
import { styleUrl } from "../../styles.js";

export class PWEventDateHeader extends LitElement {
    static properties={theme:{type:String,reflect:true},start:{type:String},end:{type:String},timezone:{type:String},options:{type:Array}};
    constructor(){super();this.theme="light";this.start="";this.end="";this.timezone="America/New_York";this.options=["America/New_York","America/Toronto","America/Vancouver","Europe/London","UTC"];}
    format(value,options){if(!value)return "Select date";try{return new Intl.DateTimeFormat("en-CA",{timeZone:this.timezone,...options}).format(new Date(value));}catch{return "Invalid date";}}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/event-date-header", new URL("./event-date-header.css", import.meta.url))}><section><h2><time datetime=${this.start}>${this.format(this.start,{weekday:"long",month:"short",day:"numeric",year:"numeric"})}</time></h2><div class="times"><p><time datetime=${this.start}>${this.format(this.start,{hour:"numeric",minute:"2-digit"})}</time>${this.end?html` to <time datetime=${this.end}>${this.format(this.end,{hour:"numeric",minute:"2-digit"})}</time>`:nothing}</p><pw-timezone-selector compact .date=${this.start} .options=${this.options} .value=${this.timezone} @change=${e=>{e.stopPropagation();this.timezone=e.detail.value;this.dispatchEvent(new CustomEvent("change",{detail:{timezone:this.timezone},bubbles:true,composed:true}));}}></pw-timezone-selector></div></section>`;}
}
customElements.define("pw-event-date-header",PWEventDateHeader);
