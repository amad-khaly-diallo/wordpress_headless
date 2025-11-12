import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "https://amad-khaly-diallo.students-laplateforme.io/wordpress/wp-json/wp/v2/posts";

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [allPosts, setAllPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const resPost = await fetch(`${API_URL}/${id}?_embed`);
        const dataPost = await resPost.json();
        setPost(dataPost);

        const resAll = await fetch(`${API_URL}?per_page=100&_fields=id,title`);
        const dataAll = await resAll.json();
        setAllPosts(dataAll);
      } catch (error) {
        console.error("Erreur :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) return <p className="loading">Chargement...</p>;
  if (!post) return <p>Article introuvable.</p>;

  const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  // Trouver index du post actuel
  const currentIndex = allPosts.findIndex((p) => p.id === post.id);
  const prevPost = allPosts[currentIndex - 1];
  const nextPost = allPosts[currentIndex + 1];

  return (
    <div className="post-detail">
      <Link to="/" className="back-btn">← Retour aux articles</Link>

      <h1 dangerouslySetInnerHTML={{ __html: post.title.rendered }} />

      {image && <img src={image} alt={post.title.rendered} className="detail-image" />}

      <div className="post-content" dangerouslySetInnerHTML={{ __html: post.content.rendered }} />

      <div className="navigation">
        {prevPost && (
          <Link to={`/post/${prevPost.id}`} className="prev-post">
            ← {prevPost.title.rendered}
          </Link>
        )}
        {nextPost && (
          <Link to={`/post/${nextPost.id}`} className="next-post">
            {nextPost.title.rendered} →
          </Link>
        )}
      </div>
    </div>
  );
}

export default PostDetail;
