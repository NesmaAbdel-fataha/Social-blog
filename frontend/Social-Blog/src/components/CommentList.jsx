// src/components/CommentList.jsx
import { useEffect, useState } from "react";
import { getAllComments, deleteComment, updateComment } from "../utils/api";

export function CommentList({ token }) {
  const [comments, setComments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");

  const fetchComments = async () => {
    try {
      const data = await getAllComments(token);
      setComments(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteComment(token, id);
      setComments(comments.filter(c => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = async (id) => {
    try {
      const updated = await updateComment(token, id, editText);
      setComments(comments.map(c => (c._id === id ? updated : c)));
      setEditingId(null);
      setEditText("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      {error && <p className="text-red-500">{error}</p>}
      {comments.map(comment => (
        <div key={comment._id} className="border p-2 mb-2 rounded">
          <p className="font-bold">{comment.username}</p>
          {editingId === comment._id ? (
            <>
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="border p-2 rounded w-full"
              />
              <button
                onClick={() => handleEdit(comment._id)}
                className="bg-green-500 text-white p-1 rounded mt-1"
              >
                Save
              </button>
              <button
                onClick={() => setEditingId(null)}
                className="bg-gray-500 text-white p-1 rounded mt-1 ml-1"
              >
                Cancel
              </button>
            </>
          ) : (
            <p>{comment.text}</p>
          )}
          {/* افتراضياً هنعرض أزرار تعديل وحذف لو المستخدم هو المالك أو Admin */}
          <div className="flex gap-2 mt-1">
            <button
              onClick={() => { setEditingId(comment._id); setEditText(comment.text); }}
              className="bg-yellow-500 text-white p-1 rounded"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(comment._id)}
              className="bg-red-500 text-white p-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
