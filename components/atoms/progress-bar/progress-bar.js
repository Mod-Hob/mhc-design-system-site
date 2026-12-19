import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Atom: a labelled progress bar, e.g. "Annual minimum 42 / 21 EP". A native <progress> carries the value for
// assistive technology; the drawn bar is decoration. tone: "" (theme colour), "success" or "warning".
export class PWProgressBar extends LitElement {
    static properties={label:{type:String},value:{type:Number},max:{type:Number},valueText:{type:String,attribute:"value-text"},tone:{type:String,reflect:true}};
    constructor(){super();this.label="";this.value=0;this.max=100;this.valueText="";this.tone="";}
    render(){
        const max=this.max>0?this.max:100, share=Math.max(0,Math.min(1,(Number(this.value)||0)/max));
        const text=this.valueText||`${this.value} / ${max}`;
        return html`<link rel="stylesheet" href=${styleUrl("atoms/progress-bar", new URL("./progress-bar.css", import.meta.url))}><div class="row"><span class="label" id="label">${this.label}</span><span class="value">${text}</span></div>
        <progress aria-labelledby="label" value=${Math.min(Number(this.value)||0,max)} max=${max} aria-valuetext=${text||nothing}></progress>
        <div class="track" aria-hidden="true"><div class="fill" style="inline-size:${(share*100).toFixed(1)}%"></div></div>`;}
}
customElements.define("pw-progress-bar",PWProgressBar);
