// fectory function ////////////
// const createObj = (firstName, age, lastName) =>{
//     return{
//         firstName,
//         lastName,
//         age,
//         message () {
//             return `Hey! what's up this message send from ${this.firstName} and his age is ${this.age} and last name is ${this.lastName}`
//         }
//     }
// }
// const obj1 = createObj("anon", 23, "barman");
// console.log(obj1, obj1.message());

// contructor function ////////////
// const contFunc = (firstName, age, lastname) =>{
//     this.firstName = firstName;
//     this.age = age;
//     this.lastname = lastname;
//     this.message = function () {
//         return `Hey! what's up this message send from ${this.firstName} and his age is ${this.age} and last name is ${this.lastname}`
//     }
// }

// Ep: 1 Abstraction, Encapsulation and factory function
// Abstaction
const userObj = {
    firstName: "anon",
    lastName: "barman",
    age: 19,
};
const getUserAgeYear = () =>{
    return new Date().getFullYear() - userObj.age;
}
// console.log(getUserAgeYear());

// Enscapsulation
const userObj2 = {
    firstName: "anon",
    lastName: "barman",
    age: 18,
    getUserAgeYear (){
        return new Date().getFullYear() - this.age
    }
}
// console.log(userObj2.getUserAgeYear());
// Factory function
const createUserObj = (firstName, lastName, age) =>{
    return{
        firstName,
        lastName,
        age,
        getUserAgeYear (){
            return new Date().getFullYear() - this.age;
        },
        message (){
            return `Hey! what's up this message send from ${this.firstName} and his age is ${this.age} and last name is ${this.lastName}`;
        }
    }
}
const user1 = createUserObj("anon", "barman", 19);
console.log(user1.getUserAgeYear(), user1.message());
const user2 = createUserObj("sukdhan", "barman", 24);
console.log(user1.getUserAgeYear(), user1.message());