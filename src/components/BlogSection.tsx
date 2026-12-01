import Link from "next/link";
import { ArrowDownRight, MessageSquare, User } from "lucide-react";

const posts = [
  {
    title: "Sustainable Building Practices for Modern Projects",
    image: "/images/hero-construction.jpg",
    date: "28",
    month: "June",
    author: "John Doe",
    comments: "04",
  },
  {
    title: "The Role of Architects in Building Design",
    image: "/images/about-right.jpg",
    date: "28",
    month: "June",
    author: "John Doe",
    comments: "04",
  },
  {
    title: "Best Materials for Long-Lasting Structures",
    image: "/images/about-left.jpg",
    date: "28",
    month: "June",
    author: "John Doe",
    comments: "04",
  },
];

export default function BlogSection() {
  return (
    <section className="section-white">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 46 }}>
          <span className="eyebrow-center">News &amp; Blog</span>
          <h2 className="section-title">Our Latest News update</h2>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post.title} className="blog-card">
              <div className="blog-thumb">
                <img src={post.image} alt={post.title} />
                <div className="blog-date-badge">
                  <div>{post.date}</div>
                  <div>{post.month}</div>
                </div>
              </div>
              <div className="blog-body">
                <h3 style={{ fontSize: "1.18rem", marginBottom: 14 }}>
                  {post.title}
                </h3>
                <Link
                  href="/blog-grid"
                  style={{
                    color: "var(--orange)",
                    fontSize: "0.82rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  READ MORE <ArrowDownRight size={14} />
                </Link>
                <div className="blog-meta">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <User size={14} color="#ff5a1f" /> By {post.author}
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                    <MessageSquare size={14} color="#ff5a1f" /> Comments ({post.comments})
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
