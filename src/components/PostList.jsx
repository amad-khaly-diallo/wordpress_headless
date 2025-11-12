import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://amad-khaly-diallo.students-laplateforme.io/wordpress/wp-json/wp/v2/posts";

function PostList() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}?page=${page}&per_page=6&_embed`);
        const data = await response.json();
        const total = response.headers.get("X-WP-TotalPages");
        setTotalPages(Number(total));
        setPosts(data);
      } catch (error) {
        console.error("Erreur :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [page]);

  const nextPage = () => page < totalPages && setPage(page + 1);
  const prevPage = () => page > 1 && setPage(page - 1);

  if (loading) return <p className="loading">Chargement des articles...</p>;

  return (
    <main>
      <div className="articles">
        {posts.map((post) => (
            console.log(post.id),
          <Link to={`/post/${post.id}`} key={post.id} className="card-link">
            <article className="card">
              {post._embedded?.["wp:featuredmedia"]?.[0]?.source_url && (
                <img
                  src={post._embedded["wp:featuredmedia"][0].source_url}
                  alt={post.title.rendered}
                  className="card-image"
                />
              )}
              <h2 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
              <p
                dangerouslySetInnerHTML={{
                  __html: post.excerpt.rendered.slice(0, 150) + "...",
                }}
              />
              <span className="read-more">Lire l’article →</span>
            </article>
          </Link>
        ))}
      </div>

      <div className="pagination">
        <button onClick={prevPage} disabled={page === 1}>
          ← Précédent
        </button>
        <span>
          Page {page} / {totalPages}
        </span>
        <button onClick={nextPage} disabled={page === totalPages}>
          Suivant →
        </button>
      </div>
    </main>
  );
}

export default PostList;
