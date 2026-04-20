import { creatComments, deleteComments, getComments } from "./modules/comments/index.js";
import { creatPosts, getPosts } from "./modules/posts/index.js";
import { getUsers, getUsersById } from "./modules/users/index.js";

let idComment = prompt("Ingrese el ID para eliminar el comentario");
deleteComments(idComment);

// const comment ={
// postId: 5,
// name."Aprendiendo",
// body: "Estoy aprendiendo"
// }

// creatComments(comment)

// let ListaUsuarios = await getUsers();
// let usuario = await getUsersById(9);
// let listaPosts = await getPosts();
// let listaComments = await getComments();

// console.log(ListaUsuarios);
// console.log(usuario);
// console.log(listaPosts);
// console.log(listaComments);

// let userId = promt("Ingrese el userId")
// let title = prompt("Ingrese el title")
// let body = prompt("Igrese el body")
// conts posts = {
// userId,
// title,
// body,
// }

// creatPosts(posts)