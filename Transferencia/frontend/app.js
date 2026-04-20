import { getUsers, getPosts, validateDelete } from './modules/index.js';
 
async function main() {
    try {
        // Enunciado 1 — usuarios activos con total de posts
        console.log("Usuarios:", await getUsers());
 
        // Enunciado 2 — posts con conteo de comentarios
        console.log("Posts:", await getPosts());
 
        // Enunciado 4 — validar si se puede eliminar el post con id 4
        const resultado = await validateDelete(4);
        console.log("Resultado eliminación:", resultado);
 
    } catch (error) {
        console.error("Error:", error.message);
    }
}
 
main();
 