import { posts } from "@/data/posts";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {

  const { id } = await params;

  const post = posts.find(
    (post) => post.id === Number(id)
  );

  return Response.json(post);
}
