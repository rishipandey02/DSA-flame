// create node

function Node(value, next = null) {
  this.value = value;
  this.next = next;
}

// const node = new Node(2)
// console.log(node)

// null LinkList

function LinkList() {
  this.head = null;
  this.length = 0;
}

// add item in LinkList

LinkList.prototype.addItem = function (value) {
  const node = new Node(value);
  if (this.head === null) {
    this.head = node;
  } else {
    let currentNode = this.head;
    while (currentNode.next !== null) {
      currentNode = currentNode.next;
    }
    currentNode.next = node;
  }
  this.length++;
};

// add element to the head

LinkList.prototype.addToHead = function (value) {
  const node = new Node(value);
  if (this.head === null) {
    this.head = node;
  } else {
    node.next = this.head;
    this.head = node;
  }
  this.length++;
};

LinkList.prototype.addAtIndex = function (index, value) {
  if (index === 0) {
    this.addToHead(value);
    return;
  }
  if (index === this.length) {
    this.addItem(value);
    return;
  }
  const node = new Node(value);
  let currentNode = this.head;
  let currentIndex = 0;

  while (currentIndex < index - 1) {
    currentNode = currentNode.next;
    currentIndex++;
  }
  node.next = currentNode.next;
  this.length++;
};

LinkList.prototype.get = function (index) {
  if (index < 0 || index >= this.length) {
    return -1;
  }
  if (index === 0) {
    return this.head.value;
  } else {
    let currentNode = this.head;
    let currentIndex = 0;

    while (currentIndex < index) {
      currentNode = currentNode.next;
      currentIndex++;
    }
    return currentNode.value;
  }
};

 LinkList.prototype.delete = function (index){
  if(index<0 || index>= this.length){
    throw new Error("Please Enter Correct Index")
  }
  if(index === 0){
    this.head = this.head.next
  }else{
    let currentNode = this.head
    let currentIndex = 0

    while(currentIndex < index-1){
      currentNode = currentNode.next
    }
    currentNode.next = currentNode.next.next
  } 
this.length--}

let mylinklist = new LinkList();
mylinklist.addItem(2);
mylinklist.addItem(4);
mylinklist.addToHead(1);
console.log(mylinklist);
