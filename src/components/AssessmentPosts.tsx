"use client";

import { useState } from "react";
import axios from "axios";
import CommentCard, { type Comment } from "./CommentCard";

export default function AssessmentPosts() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get<Comment[]>(
        "https://jsonplaceholder.typicode.com/comments",
        { params: { _limit: 6 } }
      );
      setComments(response.data);
    } catch {
      setError("Could not load comments. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Comments</h1>
      <button type="button" onClick={loadData} disabled={loading}>
        {loading ? "Loading..." : "Load Data"}
      </button>
      {error && <p role="alert">{error}</p>}
      {comments.map((comment) => (
        <CommentCard key={comment.id} data={comment} />
      ))}
    </section>
  );
}
