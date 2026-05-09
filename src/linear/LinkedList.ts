class Node<T> {
    public value: T;
    public next: Node<T> | null;

    constructor(value: T) {
        this.value = value;
        this.next = null;
    }
}

export class LinkedList<T> {
    private head: Node<T> | null = null;
    private size: number = 0;

    append(value: T): void {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }

    prepend(value: T): void {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    print(): void {
        let current = this.head;
        let listValues = "";
        while (current) {
            listValues += `${current.value} -> `;
            current = current.next;
        }
        console.log(listValues + "null");
    }

    removeFirst(): void {
        if (this.head) {
            this.head = this.head.next;
            this.size--;
        }
    }
    
    getSize(): number {
        return this.size;
    }
}
