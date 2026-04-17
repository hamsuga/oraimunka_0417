/**
 * @callback ActivateCallback
 * @returns {void}
 */
class ViewElement {
    /**
     * @type {string}
     */
    #id
    /**
     * @type {HtmlDivElement}
     */
    #div
    /**
     * @type {ActivateCallback}
     */
    #ActivateCallback

    /**
     * @param {string} id 
     */
    constructor(id){
        this.#id = id;
        this.#div = document.createElement("div");
        this.#ActivateCallback = null;
    }
    /**
     * @param {HTMLElement} parentElement 
     */
    appendTo(parentElement) {
        parentElement.appendChild(this.#div);
    }

    navigate(){
        if(this.#ActivateCallback){
            this.#ActivateCallback();
        }
    }
    /**
     * @type {string}
     */
    get id() {
        return this.#id
    }
    /**
     * @type {HtmlDivElement}
     */
    get div() {
        return this.#div
    }
}
export {ViewElement}