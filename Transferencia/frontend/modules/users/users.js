import { http } from '../helper/index.js';

export async function getUsers() {
    const users = await http.get('users');
    const posts = await http.get('posts');

    return users
        .filter(u => u.active)
        .map(user => ({
            nombre: user.name,
            totalPosts: posts.filter(p => p.userId === user.id).length
        }));
}