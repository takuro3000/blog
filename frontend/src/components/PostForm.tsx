import React, { useState } from 'react';
import { createPost } from '../api';

interface PostFormProps {
    onPostCreated: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ onPostCreated }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim()) return;

        setIsSubmitting(true);
        try {
            await createPost({ title, content });
            setTitle('');
            setContent('');
            onPostCreated();
        } catch (error) {
            alert('Failed to create post');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="post-form">
            <h2 className="section-title">Create New Post</h2>
            <div className="form-group">
                <label htmlFor="title">Title</label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter post title"
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="content">Content</label>
                <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write your thoughts..."
                    required
                />
            </div>
            <button
                type="submit"
                disabled={isSubmitting}
                className="submit-btn"
            >
                {isSubmitting ? 'Publishing...' : 'Publish Post'}
            </button>
        </form>
    );
};

export default PostForm;
