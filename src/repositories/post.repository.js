import Post from '../models/post.model.js';

class PostRepository {
    async createPost(postData) {
        const post = new Post(postData);
        return post.save();
    }

    async findPostById(id) {
        return Post.findById(id);
    }

    async deletePost(id) {
        return Post.findByIdAndDelete(id);
    }

    async addLike(postId) {
        return Post.findByIdAndUpdate(postId, {$inc: {likes: 1}}, {new: true})
    }

    async getPostByAuthor(author) {
        return Post.find({author: author});
    }

    async addComment(postId, commenter, message) {
        return Post.findByIdAndUpdate(postId, {
            $push: { comments: {
                commenter,
                message,
                date: new Date()
            }}
        }, {new: true})
    }

    async getPostsByTags(tags) {
        return Post.find({tags: {$in: tags}})
    }

    async getPostsByPeriod(dateFrom, dateTo) {
        const from = new Date(dateFrom);
        const to = new Date(dateTo);
        return Post.find({createdAt: {$gte: from, $lte: to}})
    }

    async updatePost(postId, data) {
        return Post.findByIdAndUpdate(postId, data, {new: true})
    }
}

export default new PostRepository();