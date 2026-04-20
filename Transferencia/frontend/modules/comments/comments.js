import { http } from '../helper/index.js';

export async function getAllComments() {
    return await http.get('comments');
}

export async function getCommentsByPost(postId) {
    return await http.get(`comments?postId=${postId}`);
}
