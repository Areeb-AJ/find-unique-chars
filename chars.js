function hasUniqueChars(p1){
    const mySet = new Set(p1);
    return mySet.size === p1.length;
}

let enter = prompt();
console.log(`is ${enter} have unique character`);
console.log(`${hasUniqueChars(enter)}`);