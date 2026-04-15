import { useEffect, useState } from "react";
import { Link } from "react-router";
import styles from "./Home.module.css";

export interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

function Home() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => res.json())
            .then((data: Post[]) => {
                setPosts(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Fetch error:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className={styles.loading}>데이터를 로드 중입니다...</div>;
    }

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>커뮤니티 게시판</h1>
            <table className={styles.boardTable}>
                <thead>
                    <tr>
                        <th className={styles.idCell}>번호</th>
                        <th className={styles.titleCell}>제목</th>
                        <th>작성자 ID</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map(post => (
                        <tr key={post.id} className={styles.tableRow}>
                            <td className={styles.idCell}>{post.id}</td>
                            <td className={styles.titleCell}>
                                <Link to={`/detail/${post.id}`} className={styles.link}>
                                    {post.title}
                                </Link>
                            </td>
                            <td style={{ textAlign: "center", color: "#666" }}>{post.userId}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Home;
