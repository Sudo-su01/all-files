// fetch("https://dummyjson.com/users")
//     .then((res) => res.json())
//     .then((userData) =>{
//         console.log(userData);
//         fetch(`https://dummyjson.com/posts/user/${userData.users[0].id}`)
//             .then((res) => res.json())
//             .then((postdata) =>{
//                 console.log(postdata);
//                 fetch(`https://dummyjson.com/comments/post/${postdata.posts[0].userId}`)
//                     .then((res) => res.json())
//                     .then((commentData) =>{
//                         console.log(commentData);
//                         fetch(``)
//                     })
//             })
//     })

const featchingData = async(url) =>{
    try{
        const data = await fetch(`${url}`);
        const userData = await data.json();
        console.log(userData);
    }
    catch(error){
        console.log("something waint wrong");
    }
}
featchingData('https://dummyjson.com/users')
console.log("hello");