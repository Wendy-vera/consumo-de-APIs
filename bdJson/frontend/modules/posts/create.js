import { post } from "../helper/index.js";

export const creatPosts = (body) => {
    post('posts', body);
}