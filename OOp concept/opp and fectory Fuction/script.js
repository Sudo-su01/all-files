// const obj = {
//     name: "anon",
//     age: 23,
//     message () {
//         return `hello! what's up this message from ${this.name}`;
//     },
//     newName: "future wife"
// }
// console.log(obj.message());  

// const obj = {
//     name: "anon",
//     // age: 23,
//     getAge (age){
//         return new Date().getFullYear() - age
//     }
// }
// console.log(obj.getAge());

const creatingUser = (userName, lastname, age, phonNumber) =>{
    const obj = {
        userName,
        lastname,
        age,
        phonNumber,
    };
    return obj;
};

const firstUser = creatingUser("anon", "barman", 19, 9348343049);
const secondUser = creatingUser("suk", "barman", 28, 3242342344);
const thirdUser = creatingUser("sushanta", "barman", 20, 2342349834);
console.log(firstUser === secondUser);
