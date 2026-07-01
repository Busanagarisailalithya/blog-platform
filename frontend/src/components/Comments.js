import { useState, useEffect } from "react";
import axios from "axios";

function Comments({ postId }) {
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5001/api/comments/${postId}`
      );

      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addComment = async () => {
    if (!comment) return;

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        `http://localhost:5001/api/comments/${postId}`,
        {
          comment,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComment("");

      fetchComments();
    } catch (err) {
      console.log(err);
      alert("Please login first");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h4>Comments</h4>

      <input
        type="text"
        placeholder="Write a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={{
          width: "70%",
          padding: "8px",
        }}
      />

      <button
        onClick={addComment}
        style={{ marginLeft: "10px" }}
      >
        Add Comment
      </button>

      <div style={{ marginTop: "15px" }}>
        {comments.map((item) => (
          <div
            key={item._id}
            style={{
              borderBottom: "1px solid #ddd",
              padding: "8px 0",
            }}
          >
            <strong>{item.user?.name}</strong>

            <p>{item.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Comments;