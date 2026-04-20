import { destroy } from "../helper/index.js"

export const deleteComments = (id) => {
    destroy(`comments/${id}`);
}
