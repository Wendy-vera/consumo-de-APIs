import { http } from '../helper/index.js';

export async function getPosts() {
    const posts = await http.get('posts');
    const comments = await http.get('comments');

    return posts.map(post => {
        const count = comments.filter(c => c.postId === post.id).length;
        return {
            titulo: post.title,
            comentarios: count,
            estado: count > 0 ? "Con comentarios" : "Sin comentarios"
        };
    });
}

export async function validateDelete(postId) {
    const comments = await http.get(`comments?postId=${postId}`);

    if (comments.length > 0) {
        return "No se puede eliminar la publicación porque tiene comentarios";
    }

    const success = await http.delete('posts', postId);
    return success ? "Publicación eliminada correctamente" : "Error al eliminar";
}