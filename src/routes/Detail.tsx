import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Post } from "./Home.tsx";
import styles from "./Detail.module.css";

function Detail() {
    const { id } = useParams();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) return;

        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then(res => res.json())
            .then((data: Post) => {
                setPost(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("데이터 로딩 실패:", err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className={styles.loading}>본문을 불러오는 중입니다...</div>;
    }

    if (!post || !post.title) {
        return (
            <div className={styles.notFound}>
                <p>포스트를 찾을 수 없습니다.</p>
                <Link to="/" className={styles.backLink}>
                    목록으로 돌아가기
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <Link to="/" className={styles.backLink}>
                ← 목록으로 돌아가기
            </Link>

            <article className={styles.article}>
                <h1 className={styles.title}>{post.title}</h1>
                <div className={styles.meta}>
                    <span>게시물 번호: {post.id}</span>
                    <span style={{ margin: "0 12px" }}>|</span>
                    <span>작성자: User {post.userId}</span>
                </div>
                <div className={styles.body}>{post.body}</div>
            </article>
        </div>
    );
}

export default Detail;