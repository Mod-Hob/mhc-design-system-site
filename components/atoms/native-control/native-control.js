import { LitElement } from "lit";

export class PWNativeControl extends LitElement {
    static properties = {
        name: {type:String}, defaultValue:{type:String,attribute:"value"},
        label:{type:String}, theme:{type:String,reflect:true},
        disabled:{type:Boolean,reflect:true}, required:{type:Boolean,reflect:true},
        formId:{type:String,attribute:"form"}, accessibleName:{type:String,attribute:"aria-label"}
    };
    constructor() {
        super(); this.name=""; this.defaultValue=""; this.label=""; this.theme="light";
        this.disabled=false; this.required=false; this.formId=""; this.accessibleName="";
        this._form=null; this._onReset=()=>queueMicrotask(()=>this.sync());
    }
    createRenderRoot(){return this;}
    connectedCallback(){
        super.connectedCallback();
        const href=this.constructor.stylesheet;
        if(href&&!Array.from(this.ownerDocument.querySelectorAll('link[rel="stylesheet"]')).some(l=>l.href===href)){
            const link=this.ownerDocument.createElement("link");link.rel="stylesheet";link.href=href;this.ownerDocument.head.append(link);
        }
        this.requestUpdate();
    }
    disconnectedCallback(){this._form?.removeEventListener("reset",this._onReset);this._form=null;super.disconnectedCallback();}
    get control(){return this.querySelector(".pw-native-control");}
    get value(){return this.control?.value ?? this._pendingValue ?? this.defaultValue;}
    set value(v){if(this.control){this.control.value=String(v??"");this.sync();}else this._pendingValue=String(v??"");}
    get form(){return this.control?.form??null;}
    get validity(){return this.control?.validity;}
    get validationMessage(){return this.control?.validationMessage??"";}
    get willValidate(){return this.control?.willValidate??false;}
    checkValidity(){return this.control?.checkValidity()??true;}
    reportValidity(){return this.control?.reportValidity()??true;}
    setCustomValidity(message){this.control?.setCustomValidity(message);}
    focus(options){this.control?.focus(options);}
    sync(){}
    updated(changed){
        const c=this.control;if(!c)return;
        if(this._pendingValue!==undefined){c.value=this._pendingValue;delete this._pendingValue;}
        else if(changed.has("defaultValue"))c.value=this.defaultValue;
        const f=c.form;
        if(f!==this._form){this._form?.removeEventListener("reset",this._onReset);this._form=f;f?.addEventListener("reset",this._onReset);}
        this.sync();
    }
}
