import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";

const greyText = "#4F4F4D";
const creamBg = "#F5F2E9";
const sidebarBg = "#fff";
const sidebarBorder = "#e0e0e0";

// Example blog posts data
const posts = [
  {
    id: 1,
    title: "Hello world!",
    content: "Welcome to WordPress. This is your first post. Edit or delete it, then start writing!",
    date: "2025-07-01",
    author: "infineze@gmail.com",
    comments: 1,
    category: "Uncategorized"
  },
  {
    id: 2,
    title: "React Blog Example",
    content: "This is a sample blog post for demonstrating the blog page.",
    date: "2024-12-15",
    author: "infineze@gmail.com",
    comments: 2,
    category: "React"
  },
  {
    id: 3,
    title: "Year in Review",
    content: "A look back at the highlights of the year.",
    date: "2024-01-10",
    author: "infineze@gmail.com",
    comments: 0,
    category: "Review"
  }
];

function getYear(dateStr) {
  return new Date(dateStr).getFullYear();
}

export default function Blogs() {
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newBlog, setNewBlog] = useState({
    title: "",
    content: "",
    date: "",
    author: "",
    comments: 0,
    category: ""
  });
  const [allPosts, setAllPosts] = useState(posts);

  // Filter posts by search and year
  const filteredPosts = allPosts.filter(post => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.content.toLowerCase().includes(search.toLowerCase());
    const matchesYear = selectedYear ? getYear(post.date) === selectedYear : true;
    return matchesSearch && matchesYear;
  });

  // Get unique years for "Year Posts"
  const years = Array.from(new Set(allPosts.map(p => getYear(p.date)))).sort((a, b) => b - a);

  // Recent posts (latest 5)
  const recentPosts = [...allPosts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  // Post to display (selected or first filtered)
  const postToShow = selectedPost
    ? allPosts.find(p => p.id === selectedPost)
    : filteredPosts[0];

  // Add blog handler
  const handleAddBlog = () => {
    if (!newBlog.title || !newBlog.content || !newBlog.date || !newBlog.author) return;
    setAllPosts([
      {
        ...newBlog,
        id: allPosts.length + 1,
        comments: 0,
        category: newBlog.category || "Uncategorized"
      },
      ...allPosts
    ]);
    setShowAddModal(false);
    setNewBlog({
      title: "",
      content: "",
      date: "",
      author: "",
      comments: 0,
      category: ""
    });
  };

  return (
    <div style={{
      background: creamBg,
      minHeight: "100vh",
      paddingTop: 80,
      boxSizing: "border-box",
      position: "relative"
    }}>
      {/* Page Heading */}
      <div style={{
        width: "100%",
        textAlign: "center",
        marginBottom: 32
      }}>
        <h1 style={{
          color: greyText,
          fontWeight: "bold",
          fontSize: 38,
          letterSpacing: 2,
          margin: 0
        }}>
          Blogs
        </h1>
        <h6>
          Your Direction In The Financial Market
        </h6>
      </div>
      <div
        className="blog-flex-wrap"
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          display: "flex",
          gap: 32,
          padding: "0 24px",
          flexDirection: "row"
        }}
      >
        {/* Main Content */}
        <div
          className="blog-main-content"
          style={{
            flex: 2,
            background: "#fff",
            borderRadius: 12,
            padding: "48px",
            boxShadow: "0 4px 24px #e0e8f0",
            minHeight: 400,
            marginBottom: 32
          }}
        >
          {postToShow ? (
            <>
              <h2 style={{
                color: greyText,
                fontWeight: 800,
                fontSize: 32,
                margin: 0,
                marginBottom: 32,
                letterSpacing: 2
              }}>
                {postToShow.title}
              </h2>
              <div style={{
                background: "#888",
                color: "#fff",
                fontSize: 18,
                padding: "4px 8px",
                borderRadius: 2,
                marginBottom: 18,
                display: "inline-block"
              }}>
                {postToShow.comments} Comment{postToShow.comments !== 1 && "s"} / {postToShow.category} / {postToShow.author} / {getYear(postToShow.date)}
              </div>
              <p style={{
                color: greyText,
                fontSize: 20,
                marginBottom: 24
              }}>
                {postToShow.content}
              </p>
            </>
          ) : (
            <div style={{ color: greyText, fontSize: 22 }}>No posts found.</div>
          )}
        </div>
        {/* Sidebar */}
        <div
          className="blog-sidebar"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 32,
            marginBottom: 32
          }}
        >
          {/* Search Box */}
          <div style={{
            background: sidebarBg,
            border: `1px solid ${sidebarBorder}`,
            borderRadius: 8,
            padding: 24
          }}>
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setSelectedPost(null);
              }}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 4,
                border: `1px solid ${sidebarBorder}`,
                fontSize: 18,
                color: greyText,
                background: creamBg,
                outline: "none"
              }}
            />
          </div>
          {/* Recent Posts */}
          <div style={{
            background: sidebarBg,
            border: `1px solid ${sidebarBorder}`,
            borderRadius: 8,
            padding: 24
          }}>
            <div style={{
              color: greyText,
              fontWeight: 700,
              fontSize: 22,
              marginBottom: 12
            }}>
              Recent Posts
            </div>
            {recentPosts.map(post => (
              <div
                key={post.id}
                onClick={() => {
                  setSelectedPost(post.id);
                  setSelectedYear(null);
                }}
                style={{
                  color: greyText,
                  fontSize: 18,
                  marginBottom: 8,
                  cursor: "pointer",
                  fontWeight: selectedPost === post.id ? "bold" : "normal",
                  textDecoration: selectedPost === post.id ? "underline" : "none"
                }}
              >
                {post.title}
              </div>
            ))}
          </div>
          {/* Year Posts */}
          <div style={{
            background: sidebarBg,
            border: `1px solid ${sidebarBorder}`,
            borderRadius: 8,
            padding: 24
          }}>
            <div style={{
              color: greyText,
              fontWeight: 700,
              fontSize: 22,
              marginBottom: 12
            }}>
              Year Posts
            </div>
            {years.map(year => (
              <div
                key={year}
                onClick={() => {
                  setSelectedYear(year);
                  setSelectedPost(null);
                }}
                style={{
                  color: greyText,
                  fontSize: 18,
                  marginBottom: 8,
                  cursor: "pointer",
                  fontWeight: selectedYear === year ? "bold" : "normal",
                  textDecoration: selectedYear === year ? "underline" : "none"
                }}
              >
                {year}
              </div>
            ))}
            {selectedYear && (
              <div
                onClick={() => setSelectedYear(null)}
                style={{
                  color: "#888",
                  fontSize: 16,
                  marginTop: 8,
                  cursor: "pointer",
                  textDecoration: "underline"
                }}
              >
                Clear Year Filter
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Plus Icon Button */}
      <button
        onClick={() => setShowAddModal(true)}
        style={{
          position: "fixed",
          right: 32,
          bottom: 32,
          background: "#4F4F4D",
          color: "#fff",
          border: "none",
          borderRadius: "50%",
          width: 56,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 28,
          boxShadow: "0 4px 16px #bbb",
          cursor: "pointer",
          zIndex: 1000
        }}
        title="Add Blog"
      >
        <FaPlus />
      </button>
      {/* Add Blog Modal */}
      {showAddModal && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2000
        }}>
          <div style={{
            background: "#fff",
            borderRadius: 12,
            padding: 32,
            minWidth: 320,
            maxWidth: 400,
            boxShadow: "0 4px 24px #e0e8f0",
            color: greyText
          }}>
            <h2 style={{ marginTop: 0, color: greyText, fontWeight: 700, fontSize: 24 }}>Add Blog</h2>
            <input
              type="text"
              placeholder="Title"
              value={newBlog.title}
              onChange={e => setNewBlog({ ...newBlog, title: e.target.value })}
              style={{
                width: "100%", marginBottom: 12, padding: 8, fontSize: 16, borderRadius: 4, border: `1px solid ${sidebarBorder}`
              }}
            />
            <textarea
              placeholder="Content"
              value={newBlog.content}
              onChange={e => setNewBlog({ ...newBlog, content: e.target.value })}
              style={{
                width: "100%", marginBottom: 12, padding: 8, fontSize: 16, borderRadius: 4, border: `1px solid ${sidebarBorder}`, minHeight: 60
              }}
            />
            <input
              type="date"
              value={newBlog.date}
              onChange={e => setNewBlog({ ...newBlog, date: e.target.value })}
              style={{
                width: "100%", marginBottom: 12, padding: 8, fontSize: 16, borderRadius: 4, border: `1px solid ${sidebarBorder}`
              }}
            />
            <input
              type="text"
              placeholder="Author"
              value={newBlog.author}
              onChange={e => setNewBlog({ ...newBlog, author: e.target.value })}
              style={{
                width: "100%", marginBottom: 12, padding: 8, fontSize: 16, borderRadius: 4, border: `1px solid ${sidebarBorder}`
              }}
            />
            <input
              type="text"
              placeholder="Category"
              value={newBlog.category}
              onChange={e => setNewBlog({ ...newBlog, category: e.target.value })}
              style={{
                width: "100%", marginBottom: 16, padding: 8, fontSize: 16, borderRadius: 4, border: `1px solid ${sidebarBorder}`
              }}
            />
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
              <button
                onClick={() => setShowAddModal(false)}
                style={{
                  background: "#eee", color: greyText, border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer"
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddBlog}
                style={{
                  background: "#4F4F4D", color: "#fff", border: "none", borderRadius: 4, padding: "8px 16px", cursor: "pointer"
                }}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Responsive styles */}
      <style>
        {`
        @media (max-width: 1100px) {
          .blog-flex-wrap {
            flex-direction: column !important;
            gap: 0 !important;
          }
          .blog-main-content, .blog-sidebar {
            margin-bottom: 24px !important;
          }
        }
        @media (max-width: 700px) {
          .blog-main-content, .blog-sidebar {
            padding: 16px !important;
            border-radius: 8px !important;
          }
          .blog-main-content {
            font-size: 16px !important;
            padding: 16px !important;
          }
          .blog-sidebar {
            padding: 12px !important;
          }
        }
        @media (max-width: 500px) {
          .blog-main-content, .blog-sidebar {
            padding: 8px !important;
            border-radius: 4px !important;
          }
          .blog-main-content {
            font-size: 14px !important;
            padding: 8px !important;
          }
          .blog-sidebar {
            padding: 8px !important;
          }
        }
        `}
      </style>
    </div>
  );
}