import React, { useState, useEffect } from 'react'
import './QueryExample.css';
import { useQuery } from '@tanstack/react-query';

interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

const fetchPosts = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    return res.json();
}

const QueryExample = () => {
    const [loadData, setLoadData] = useState(false)
    const { data: posts, isLoading, error, refetch } = useQuery({ queryKey: ['posts'], queryFn: fetchPosts, enabled: loadData, staleTime: 0 , gcTime: 1000 * 5, refetchOnWindowFocus: true})
    // const [posts, setPosts] = useState<Post[]>([]);

    // useEffect(() => {
    //     async function fetchPosts()  {
    //         const res = await fetch("https://jsonplaceholder.typicode.com/posts")
    //         const data = await res.json();
    //         setPosts(data.slice(0, 10)); // Limiting to 10 posts for better display
    //     }
    //     fetchPosts();
    // }, [])

    return (
        <div className="posts-container">
            <h1>Posts</h1>
            <button onClick={() => setLoadData(!loadData)}>click to load data</button>
            <button onClick={() => refetch()}>refetch data</button>
            <div className="posts-grid">
                {isLoading && <p>Loading.......</p>}
                {error && <p>something went wrong......</p>}
                {posts?.map(post => (
                    <div key={post.id} className="post-card">
                        <div className="post-card-header">
                            <span className="post-id">#{post.id}</span>
                            <span className="post-user">User {post.userId}</span>
                        </div>
                        <h3 className="post-title">{post.title}</h3>
                        <p className="post-body">{post.body}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default QueryExample;
