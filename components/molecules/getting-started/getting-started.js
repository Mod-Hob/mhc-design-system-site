import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

// Molecule: a short list of first things to try in a tool. Each step ticks itself off once the person has done it.
// items: [{key, label, done?, href?}]. href makes the step a link, for a step that is on another page.
// It keeps nothing and has no place of its own: the page says what is done, remembers whether it is open, and puts it
// somewhere (floating adds the shadow for a card above the page). Hidden, it is one button that says how far the person is.
// Fires "getting-started-toggle" with {open, finished} when the person hides it or brings it back.
// Words with numbers in them: {done} and {all} in open-label.
export class PWGettingStarted extends LitElement {
    static properties={items:{type:Array},heading:{type:String},note:{type:String},doneNote:{type:String,attribute:"done-note"},
        hideLabel:{type:String,attribute:"hide-label"},openLabel:{type:String,attribute:"open-label"},doneLabel:{type:String,attribute:"done-label"},
        open:{type:Boolean,reflect:true},floating:{type:Boolean,reflect:true},said:{state:true}};
    constructor(){super();this.items=[];this.heading="Try it";this.note="";this.doneNote="";this.hideLabel="Hide";this.openLabel="Things to try ({done} of {all})";this.doneLabel="Done";this.open=false;this.floating=false;this.said="";this.uncover=this.uncover.bind(this);}
    connectedCallback(){super.connectedCallback();document.addEventListener("focusin",this.uncover);}
    disconnectedCallback(){document.removeEventListener("focusin",this.uncover);super.disconnectedCallback();}
    /** Floating over the page, it must not hide what the keyboard has just reached: the page moves up from under it. */
    uncover(event){
        const at=event.composedPath()[0];
        if(!this.floating||!at?.matches?.(":focus-visible")||event.composedPath().includes(this))return;
        const it=at.getBoundingClientRect(),me=this.getBoundingClientRect();
        if(it.height<innerHeight/2&&it.right>me.left&&it.left<me.right&&it.bottom>me.top&&it.top<me.bottom)scrollBy({top:it.bottom-me.top+16});
    }
    get count(){return this.items.filter(i=>i.done).length;}
    get finished(){return this.items.length>0&&this.count===this.items.length;}
    willUpdate(changed){
        // Say a step that has just been ticked, for people who can't see it happen. Not the ones already done on arrival.
        const before=changed.get("items");
        if(!before?.length)return;
        const open=new Set(before.filter(i=>!i.done).map(i=>i.key)),now=this.items.filter(i=>i.done&&open.has(i.key));
        if(now.length)this.said=`${this.doneLabel}: ${now.map(i=>i.label).join(", ")}`;
    }
    async toggle(){
        this.open=!this.open;
        await this.updateComplete;
        this.renderRoot.querySelector("button")?.focus({preventScroll:true}); // the button that was pressed is gone
        this.dispatchEvent(new CustomEvent("getting-started-toggle",{detail:{open:this.open,finished:this.finished},bubbles:true,composed:true}));
    }
    step(i){return html`<li class=${i.done?"done":nothing}><span class="tick" aria-hidden="true"></span><span class="text">${i.href?html`<a href=${i.href}>${i.label}</a>`:i.label}${i.done?html`<span class="sr"> (${this.doneLabel})</span>`:nothing}</span></li>`;}
    render(){
        const note=this.finished&&this.doneNote||this.note;
        return html`<link rel="stylesheet" href=${styleUrl("molecules/getting-started", new URL("./getting-started.css", import.meta.url))}>
        ${this.open?html`<section class="card" aria-labelledby="title"><div class="top"><h2 id="title">${this.heading}</h2><button type="button" aria-expanded="true" aria-label=${`${this.hideLabel}: ${this.heading}`} @click=${this.toggle}>${this.hideLabel}</button></div>
            <ul>${this.items.map(i=>this.step(i))}</ul>${note?html`<p class="note">${note}</p>`:nothing}</section>`
        :html`<button type="button" class="pill" aria-expanded="false" @click=${this.toggle}>${this.openLabel.replace("{done}",this.count).replace("{all}",this.items.length)}</button>`}
        <span class="sr" role="status">${this.said}</span>`;}
}
customElements.define("pw-getting-started",PWGettingStarted);
