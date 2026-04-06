import { tree } from "./tree.js";

const randomArray = (size) =>
    Array.from({ length: size }, () => Math.floor(Math.random() * 100));

// 1. build tree
const t = new tree(randomArray(15));
console.log("Balanced?", t.isBalanced());

// 2. traversals
const collect = [];
t.levelOrderForEach(v => collect.push(v));
console.log("Level order:", collect);

const inOrder = [];
t.inOrderForEach(v => inOrder.push(v));
console.log("In order:", inOrder);

const preOrder = [];
t.preOrderForEach(v => preOrder.push(v));
console.log("Pre order:", preOrder);

const postOrder = [];
t.postOrderForEach(v => postOrder.push(v));
console.log("Post order:", postOrder);

// 3. unbalance it
[101, 150, 200, 300].forEach(n => t.insert(n));
console.log("\nBalanced after inserts?", t.isBalanced());

// 4. rebalance
t.rebalance();
console.log("Balanced after rebalance?", t.isBalanced());

// 5. traversals after rebalance
const rebalanced = [];
t.inOrderForEach(v => rebalanced.push(v));
console.log("In order after rebalance:", rebalanced);

// 6. test other methods
console.log("\nIncludes 50?", t.includes(50));
t.insert(50);
console.log("Includes 50 after insert?", t.includes(50));
console.log("Height of 50:", t.height(50));
console.log("Depth of 50:", t.depth(50));
t.deleteItem(50);
console.log("Includes 50 after delete?", t.includes(50));