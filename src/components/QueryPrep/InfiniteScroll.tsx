import React, { useState, useRef, useEffect, useCallback } from 'react'
import "./InfiniteScroll.css";

const InfiniteScroll = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const observerRef = useRef(null);

    const fetchData = async () => {
        if (loading || !hasMore) return;
        try {
            setLoading(true);
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=10`);
            const data = await res.json();
            if (data.length === 0) {
                setHasMore(false);
                return;
            }
            setItems(prev => [...prev, ...data])
            setPage(prev => prev + 1);
        }
        catch (error) {
            setError(error.message)

        }
        finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchData();
    }, []);

    const lastElementRef = useCallback((node) => {
        console.log(node, "node");
        if (loading) return;
        console.log(observerRef.current)
        if (observerRef.current) {
            observerRef.current.disconnect()
        }
        observerRef.current = new IntersectionObserver((entries) => {
            console.log(entries, "rentries")
            if (entries[0].isIntersecting && hasMore) {
                fetchData();
            }
        }, {
            threshold: 1,
            rootMargin: "200px",
        }

        )
        if (node) {
            observerRef.current?.observe(node)
        }
    }
        , [loading, hasMore]
    )

    return (
        <div style={{ position: "absolute" }}>
            <h2>infinite loading</h2>
            <div className="items-grid">
                {items.map((item, index) => {
                    const lastElement = index === items.length - 1;
                    return <div className="item-card" ref={lastElement ? lastElementRef : null}><h3>{item.title}</h3>
                        <p>{item.body}</p></div>
                })}

                {loading && <p>loading...</p>}
                {error && <p>{error}</p>}
                {!hasMore && <p>has no more data</p>}
            </div>
        </div>
    )
}

export default InfiniteScroll
