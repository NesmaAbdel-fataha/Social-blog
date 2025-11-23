// src/components/CreateComment.jsx
import { useState } from "react";
import { createComment } from "../utils/api";

export function CreateComment({ token, postId, onCommentCreated }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const newComment = await createComment(token, { postId, text });
      setText("");
      onCommentCreated && onCommentCreated(newComment); // تحديث القائمة في الأب
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <textarea
        placeholder="Write a comment..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border p-2 rounded"
        required
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Post Comment
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
}
