import { Stack, StackLL } from "./linear/Stack.ts";
import { Queue, QueueLL } from "./linear/Queue.ts";
import { LinkedList } from "./linear/LinkedList.ts";
import { DoublyLinkedList } from "./linear/doubleLink.js";
//queue and stack on array
const myStack =  new Stack<number>();
myStack.isempty();
myStack.push(10);
myStack.push(20);
myStack.pop();
console.log(myStack);
myStack.isempty();

const myQueue = new Queue<number>();
console.log(myQueue.isempty());
myQueue.enqueue(10);
myQueue.enqueue(20);
console.log(myQueue.size());
myQueue.peek();
myQueue.dequeue();
myQueue.print();

//linked list
const myList = new LinkedList<number>();
myList.append(1);      
myList.append(2);     
myList.prepend(0);     
myList.print();        

myList.removeFirst();  
myList.print();        
console.log("List Size:", myList.getSize());

// doubly linked list
const dll = new DoublyLinkedList<number>();
dll.append(10);
dll.append(20);
dll.prepend(5);

dll.printForward();  
dll.printBackward(); 

//linked list as stack
const stack = new StackLL<number>();
stack.push(10);
stack.push(20);
stack.print(); 

const queue = new QueueLL<string>();
queue.enqueue("A");
queue.enqueue("B");
queue.print(); 
