// const obj = {
//     name1: "anon",
//     roll: 55,
//     age: 22,
//     message(){
//         console.log(`Hello ${this.name1} your roll number is ${this.roll} and your age is ${this.age}`);
//     }
// }
// // obj.message();
// const a = {
//     run() {
//         alert("ru");
//     },
//     name3: "anonymous",
//     roll: 22
// }

// obj.__proto__ = a;
// console.log(obj.name4);
// // console.log(obj);

const obj = {
    name1: "anon",
    roll: 55,
    age: 22,
    message(){
        return `hello this message from ${this.name1} and his roll number is ${this.roll} and his age is ${this.age}`;
    }
}
const showing = {
    function(){
        return alert(obj.message());
    }
}
obj.__proto__ = showing;
obj.function();