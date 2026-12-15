import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data.js';

export default function Blog() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Travel Blog</h1>
          <p>
            Practical Himachal guides, road-trip tips, and seasonal advice from
            our local team in Kinnaur and Mandi.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {BLOG_POSTS.map((post) => (
              <article key={post.slug} className="blog-card">
                <Link
                  to={`/blog/${post.slug}`}
                  className="blog-card-media"
                  aria-label={`Read ${post.title}`}
                >
                  <div
                    className={`photo-slot ${
                      post.altGradient ? 'photo-slot-alt' : ''
                    }`}
                  >
                    <img
                      className="photo-slot-img"
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <span className="photo-slot-badge">{post.category}</span>
                  </div>
                </Link>

                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span>{post.date}</span>
                    <span aria-hidden="true">•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h2>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="muted">{post.excerpt}</p>
                  <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="btn btn-secondary btn-sm"
                    >
                      Read article
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
