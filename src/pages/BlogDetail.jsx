import { Link, useParams } from 'react-router-dom';
import { PACKAGES, getBlogBySlug } from '../data.js';

const DEFAULT_SLUG = PACKAGES[0].slug;

export default function BlogDetail() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  if (!post) {
    return (
      <>
        <section className="page-header">
          <div className="container">
            <h1>Article not found</h1>
            <p>We could not find a blog post matching &ldquo;{slug}&rdquo;.</p>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="state-box">
              <h2>Browse all articles</h2>
              <p className="muted">
                Head back to our travel blog to read our Himachal guides.
              </p>
              <Link to="/blog" className="btn">
                Back to Blog
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <div className="page-header-meta">
            <span className="header-pill">{post.category}</span>
            <span className="header-pill">{post.date}</span>
            <span className="header-pill">{post.readTime}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container article-wrap">
          <div style={{ marginBottom: '1.25rem' }}>
            <Link to="/blog" className="btn btn-secondary btn-sm">
              ← Back to Blog
            </Link>
          </div>

          <article className="card">
            <div
              className={`photo-slot article-hero ${
                post.altGradient ? 'photo-slot-alt' : ''
              }`}
            >
              <img
                className="photo-slot-img"
                src={post.imageUrl}
                alt={post.imageAlt}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <div className="article-body">
              {post.sections.map((sec) => (
                <section key={sec.heading} style={{ marginBottom: '1.75rem' }}>
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                </section>
              ))}
            </div>
          </article>

          <div
            className="card-flat"
            style={{ marginTop: '2rem', textAlign: 'center' }}
          >
            <h3>Plan your Shimla &amp; Manali road trip</h3>
            <p
              className="muted"
              style={{ maxWidth: '50ch', marginInline: 'auto' }}
            >
              6 days, 5 nights, private cab, deluxe hotels, and daily breakfast
              &amp; dinner from Delhi to Shimla, Manali, and Naggar.
            </p>
            <div
              style={{
                display: 'flex',
                gap: '0.75rem',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link to={`/book/${DEFAULT_SLUG}`} className="btn">
                Book now
              </Link>
              <Link
                to={`/packages/${DEFAULT_SLUG}`}
                className="btn btn-secondary"
              >
                View package
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
