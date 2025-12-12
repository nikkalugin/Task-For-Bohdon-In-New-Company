class PostsController {
    #request;

    constructor(request) {
        this.#request = request;
    }

    async createPost(userId, title, body) {
        return await this.#request.post('/posts', {
            data: {
                userId: userId,
                title: title,
                body: body
            }
        });
    }

    async updatePost(userId, title, body, postId) {
        return await this.#request.put(`/posts/${postId}`, {
            data: {
                userId: userId,
                title: title,
                body: body
            }
        });
    }
}

export default PostsController;