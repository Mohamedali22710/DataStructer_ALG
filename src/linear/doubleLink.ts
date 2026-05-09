class DLLNode<T> {
    public value: T;
    public next: DLLNode<T> | null = null;
    public prev: DLLNode<T> | null = null; 

    constructor(value: T) {
        this.value = value;
    }
}

export class DoublyLinkedList<T> {
    private head: DLLNode<T> | null = null;
    private tail: DLLNode<T> | null = null;
    private size: number = 0;

   
    append(value: T): void {
        const newNode = new DLLNode(value);
        
        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
           
            newNode.prev = this.tail;
            if (this.tail) this.tail.next = newNode;
            this.tail = newNode; 
        }
        this.size++;
    }

   
    prepend(value: T): void {
        const newNode = new DLLNode(value);

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
        this.size++;
    }


    printForward(): void {
        let current = this.head;
        let res = "Forward: ";
        while (current) {
            res += `${current.value} <-> `;
            current = current.next;
        }
        console.log(res + "null");
    }

  
    printBackward(): void {
        let current = this.tail;
        let res = "Backward: ";
        while (current) {
            res += `${current.value} <-> `;
            current = current.prev;
        }
        console.log(res + "null");
    }
}
