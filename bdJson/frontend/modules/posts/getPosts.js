import {get} from "../helper/index.js"

export const getPosts = async () => {
    return get('posts')
}