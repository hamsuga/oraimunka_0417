import { NavigationBar } from './NavigationBar.js';
import { ClassA } from './ClassA.js';
import { ClassB } from './ClassB.js';

const navbar = new NavigationBar();

const classA = new ClassA();
const classB = new ClassB();

navbar.addViewElement('Class A oldala', classA);
navbar.addViewElement('Class B oldala', classB);