import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Comments from "../components/Comments";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get("http://localhost:5001/api/posts");
      setPosts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deletePost = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5001/api/posts/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Blog Deleted Successfully!");

      fetchPosts();
    } catch (error) {
      console.log(error);
      alert("Error deleting blog");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Blog Platform</h1>

      {posts.map((post) => (
        <div
          key={post._id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginTop: "20px",
            borderRadius: "5px",
          }}
        >
          <h2>{post.title}</h2>

          <p>{post.content}</p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <Link to={`/edit/${post._id}`}>
              <button>Edit</button>
            </Link>

            <button onClick={() => deletePost(post._id)}>
              Delete
            </button>
          </div>

          {/* Comments Section */}
          <Comments postId={post._id} />
        </div>
      ))}
    </div>
  );
}

export default Home;