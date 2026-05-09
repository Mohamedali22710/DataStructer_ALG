import { LinkedList } from "./LinkedList.js";
export class Queue <T>{
    private items:T[];
    private rear:number;
    private front : number;
    constructor(){
        this.items = [];
        this.rear=0;
        this.front=0;
    }

    enqueue(ele:T):void{
        // this.items.push(ele);
        // console.log(`${ele} added to queue`);
        this.items[this.rear]=ele;
        console.log(`${ele} added to queue at position ${this.rear}`);
        this.rear++;
    }
    dequeue(): T | undefined{
        // return this.items.shift();
        if (this.isempty()) {
        console.log("Queue is empty");
        return undefined;
    }
        let deletitem= this.items[this.front];
        delete this.items[this.front];
        console.log(`${deletitem} removed from queue`);
        this.front++;
        if (this.isempty()) {
        this.front = 0;
        this.rear = 0;
        this.items = []; 
    }
       
        return deletitem;
    }
    isempty():boolean{
     return   this.rear - this.front === 0 ;
    }
    peek(): T | undefined{
        if(!this.isempty()){
            return this.items[this.front];
        }
        return undefined;
    }

    size():number{
        return this.rear - this.front;
    }
    print():void{
        console.log("item is ",this.items.toString());
    }
        
}
export class QueueLL<T> {
    private list: LinkedList<T> = new LinkedList<T>();


    enqueue(value: T): void {
        this.list.append(value);
    }

  
    dequeue(): void {
        this.list.removeFirst();
    }

    print(): void {
        this.list.print();
    }
}