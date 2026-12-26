export type Comment = {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
};

export default function CommentCard({ data }: { data: Comment }) {
  return (
    <article>
      <p>Post ID: {data.postId}</p>
      <p>ID: {data.id}</p>
      <h2>{data.name}</h2>
      <p>{data.email}</p>
      <p>{data.body}</p>
    </article>
  );
}
