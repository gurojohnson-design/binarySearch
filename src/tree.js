import { node } from "./node.js";

export class tree {
    constructor(array) {
        const sorted = [...new Set(array)].sort((a, b) => a - b);
        this.root = this.buildTree(sorted, 0, sorted.length - 1);
    }

    // buildTree() takes an array, sorts it, removes duplicates, sets array[middle] as root, builds a balanced tree
    buildTree(arr, start, end) {
        if (start > end) {
            return null;
        }
        let mid = Math.floor((start + end) / 2);
        let root = new node(arr[mid]);

        root.left = this.buildTree(arr, start, mid - 1);
        root.right = this.buildTree(arr, mid + 1, end);

        return root;
    }

    // includes(value) searches tree for value-- returns true or false
    includes(value, node = this.root) {
        if (!node) return false;
        if (node.value == value) {
            return true;
        }
        if (value < node.value) return this.includes(value, node.left);
        else return this.includes(value, node.right);
    }

    // insert(value) checks if value is there, if not, puts it where it belongs
    insert(value, current = this.root) {
        if (this.includes(value)) return console.log('Value already in tree');

        if (!current) return node = newBranch;

        if (value < current.value) {
            current.left = this.insert(value, current.left);
        } else if (value > current.value) {
            current.right = this.insert(value, current.right);
        }
        return current;
    }

    // deleteItem(value) deletes the given value or does nothing
    deleteItem(value, node = this.root) {
        if (!node) return;
        
        if (value < node.value) {
            node.left = this.deleteItem(value, node.left);
        } else if (value > node.value) {
            node.right = this.deleteItem(value, node.right);
        } else {
            if (!node.left) return node.right;
            if (!node.right) return node.left;

            let successor = node.right;
            while (successor.left) {
                successor = successor.left;
            }
            node.value = successor.value;
            node.right = this.deleteItem(successor.value, node.right);
        }
        return node;
    }

    // levelOrderForEach(callbackFunction) goes breadth first and runs a callback function on each value of nodes. like forEach() on an array-- if no callback is given throw error saying callback required
    levelOrderForEach(callback) {
        if (!callback) return console.log('A callback function is required');
        
        if (!this.root) return;
        const Q = [this.root];
        
        while (Q.length) {
            const node = Q.shift();
            callback(node.value);
            if (node.left) Q.push(node.left);
            if (node.right) Q.push(node.right)
        }
    }

    // inOrderForEach(callback) goes depth first and runs callback on left child, then root.value, then right child
    inOrderForEach(callback, node = this.root) {
        if (!node) return;

        this.inOrderForEach(callback, node.left);
        callback(node.value);
        this.inOrderForEach(callback, node.right);
    }

    // preOrderForEach(callback) goes depth first and runs callback on root.value, then left child, then right child
    preOrderForEach(callback, node = this.root) {
        if (!node) return;

        callback(node.value);
        this.preOrderForEach(callback, node.left);
        this.preOrderForEach(callback, node.right);
    }

    // postOrderForEach(callback) goes depth first and runs callback on left child, then right child, then root.value
    postOrderForEach(callback, node = this.root) {
        if (!node) return;

        this.postOrderForEach(callback, node.left);
        this.postOrderForEach(callback, node.right);
        callback(node.value);
    }

    //height(value) returns how many nodes are between value and furthest leaf of subtree
    height(value, node = this.root) {
        if (!node) return undefined;
        if (!this.includes(value)) return undefined;
        
        if (value < node.value) return this.height(value, node.left);
        if (value > node.value) return this.height(value, node.right);

        // get the height of subtree
        function subtreeHeight(node) {
            if (!node) return -1;
            const leftHeight = subtreeHeight(node.left);
            const rightHeight = subtreeHeight(node.right);
            return 1 + Math.max(leftHeight, rightHeight);
        }

        return subtreeHeight(node);
    }

    //depth(value) returns height of given value or undefined
    depth(value, node = this.root, counter = 0) {
        if (!node || !this.includes(value)) return undefined;

        if (value === node.value) return counter;

        if (value < node.value) return this.depth(value, node.left, counter + 1);
        if (value > node.value) return this.depth(value, node.right, counter + 1);
    }

    // isBalanced() checks if the tree is balanced from every node
    isBalanced(node = this.root) {
        function checkHeight(node) {
            if (!node) return 0;
            
            const leftHeight = checkHeight(node.left);
            if (leftHeight === -1) return -1;
            
            const rightHeight = checkHeight(node.right);
            if (rightHeight === -1) return -1;
            
            if (Math.abs(leftHeight - rightHeight) > 1) return -1;
            
            return 1 + Math.max(leftHeight, rightHeight);
        }
        return checkHeight(node) !== -1;
    }

    // rebalance() creates a new tree that is balanced
    rebalance() {
        let newArray = [];
        this.inOrderForEach((value) => newArray.push(value));
        this.root = this.buildTree(newArray, 0, newArray.length -1);
    }
}