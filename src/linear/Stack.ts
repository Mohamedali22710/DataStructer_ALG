import { LinkedList } from "./LinkedList.js";
export class Stack <T>{
    private items:T[];
    private count :number;
    constructor(){
        this.items = [];
        this.count = 0;;
    }

    //PUSH
    push(ele:T):void{
        //fist adding element from user to stack index 0 end of stack
        this.items[this.count]=ele;
        console.log(`${ele} added to ${this.count} position in stack`);
        this.count++;
    }

    pop(): T | undefined{
        let deletitem= this.items[this.count-1];
        delete this.items[this.count-1];
        this.count--;
        console.log(`${deletitem} removed from stack`);
        this.items.length= this.count;
        return deletitem;
    }
    isempty():void{
        this.count===0 ? console.log("stack is empty") : console.log("stack is not empty");
    }
    
}

//example on linkedlist


export class StackLL<T> {
    private list: LinkedList<T> = new LinkedList<T>();

    push(value: T): void {
        this.list.prepend(value);
    }

  
    pop(): void {
        this.list.removeFirst();
    }

    print(): void {
        this.list.print();
    }
}