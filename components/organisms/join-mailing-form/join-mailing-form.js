import { LitElement, html, nothing } from "lit";
import "../../molecules/input/input.js";
import "../../molecules/tooltip/tooltip.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

export class PWJoinMailingForm extends LitElement {
    static properties = {
        theme:{type:String,reflect:true}, layout:{type:String,reflect:true},
        state:{type:String,reflect:true}, message:{type:String},
        privacy:{type:String}, emailHelp:{type:String,attribute:"email-help"},
        nameValue:{type:String,attribute:"name-value"}, emailValue:{type:String,attribute:"email-value"}
    };
    constructor(){
        super(); this.theme="light"; this.layout="horizontal"; this.state="default"; this.message="";
        this.privacy=""; this.emailHelp="Enter the email address you want to use for mailing list updates.";
        this.nameValue=""; this.emailValue="";
    }
    get busy(){return this.state==="submitting";}
    get form(){return this.renderRoot.querySelector("form");}
    reset(){this.form?.reset();}
    onReset(event){const form=event.currentTarget;queueMicrotask(()=>{if(event.defaultPrevented)return;this.nameValue=form.querySelector('[name="name"]').value;this.emailValue=form.querySelector('[name="email"]').value;this.message="";});}
    submit(event){
        event.preventDefault(); if(this.busy)return;
        const form=event.currentTarget, name=form.querySelector('[name="name"]'), email=form.querySelector('[name="email"]');
        if(!name.value.trim()){name.setCustomValidity("Please enter your name.");name.reportValidity();return;}
        if(!form.reportValidity())return;
        this.dispatchEvent(new CustomEvent("subscribe",{detail:{name:name.value.trim(),email:email.value.trim()},bubbles:true,composed:true}));
    }
    render(){
        return html`<link rel="stylesheet" href=${styleUrl("organisms/join-mailing-form", new URL("./join-mailing-form.css", import.meta.url))}>
            <form @submit=${this.submit} @reset=${this.onReset} aria-busy=${String(this.busy)}>
                <div class="fields">
                    <pw-input name="name" label="Name" autocomplete="name" placeholder="Your Name" .theme=${this.theme}
                        .value=${this.nameValue} required ?disabled=${this.busy} @input=${e=>{e.currentTarget.setCustomValidity("");this.nameValue=e.currentTarget.value;}}></pw-input>
                    <pw-input name="email" type="email" label="Email" autocomplete="email" placeholder="you@example.com" .theme=${this.theme}
                        .value=${this.emailValue} required ?disabled=${this.busy} @input=${e=>{this.emailValue=e.currentTarget.value;}}>
                        <pw-tooltip slot="label-info" placement="right" tone="alternate" .theme=${this.theme} .text=${this.emailHelp}></pw-tooltip>
                    </pw-input>
                </div>
                <div class="submit">
                    <pw-button type="submit" ?disabled=${this.busy}>${this.busy?"Submitting…":"Join mailing list"}</pw-button>
                    <p class="privacy"><slot name="privacy">${this.privacy}</slot></p>
                    ${this.message?html`<p class="message" role="status">${this.message}</p>`:nothing}
                </div>
            </form>`;
    }
}
customElements.define("pw-join-mailing-form",PWJoinMailingForm);
