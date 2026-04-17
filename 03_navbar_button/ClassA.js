import { ViewElement } from './ViewElement.js';

class ClassA extends ViewElement {
    constructor() {
        super('classA');
        this.div.innerText = 'ClassADiv';
    }
}

export {ClassA}