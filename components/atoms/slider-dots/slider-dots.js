import {LitElement,html} from "lit";
import { styleUrl } from "../../styles.js";
export class PWSliderDots extends LitElement {
    static properties={count:{type:Number},current:{type:Number,reflect:true},interactive:{type:Boolean,reflect:true},theme:{type:String,reflect:true}};
    constructor(){super();this.count=9;this.current=1;this.interactive=false;this.theme="light";}
    get length(){return Math.min(100,Math.max(1,Math.floor(Number(this.count)||1)));}
    get active(){return Math.min(this.length,Math.max(1,Math.floor(Number(this.current)||1)));}
    select(n){if(!this.interactive||n===this.active)return;this.current=n;this.dispatchEvent(new CustomEvent("change",{detail:{current:n,count:this.length},bubbles:true,composed:true}));}
    key(event){const rtl=getComputedStyle(this).direction==="rtl";const n=event.key==="Home"?1:event.key==="End"?this.length:event.key==="ArrowRight"?this.active+(rtl?-1:1):event.key==="ArrowLeft"?this.active+(rtl?1:-1):null;
        if(n===null)return;event.preventDefault();const next=(n+this.length-1)%this.length+1;this.select(next);this.updateComplete.then(()=>this.renderRoot.querySelector('button[data-slide="'+next+'"]')?.focus());
    }
    render(){const items=Array.from({length:this.length},(_,i)=>i+1);return html`<link rel="stylesheet" href=${styleUrl("atoms/slider-dots", new URL("./slider-dots.css", import.meta.url))}>
        ${this.interactive?html`<div class="dots" role="group" aria-label="Slide navigation" @keydown=${e=>this.key(e)}>
            ${items.map(n=>html`<button type="button" data-slide=${n} aria-label=${"Slide "+n+" of "+this.length} aria-current=${n===this.active?"true":"false"} tabindex=${n===this.active?0:-1} @click=${()=>this.select(n)}><span></span></button>`)}</div>`:
            html`<span class="dots" role="img" aria-label=${"Slide "+this.active+" of "+this.length}>${items.map(n=>html`<span class=${n===this.active?"current":""}></span>`)}</span>`}`;}
}
customElements.define("pw-slider-dots",PWSliderDots);
