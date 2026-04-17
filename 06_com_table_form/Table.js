import { ViewElement } from "./ViewElement.js";

/**
 * Table
--
-manager: Manager
--
constructor(id: string, manager: Manager)

 */
class Table extends ViewElement {
    /**
     * @type {}
     */
    #manager

    /**
     * 
     * @param {string} id 
     * @param {*} manager 
     */
    constructor(id,manager) {
        super(Table)
        this.#manager = manager

        const table = document.createElement("table")
        document.appendChild(table)
        const head = document.createElement("header")
        table.appendChild.head
        const trhead = document.createElement("tr")
        head.appendChild(trhead)

    }
}
export {Table}