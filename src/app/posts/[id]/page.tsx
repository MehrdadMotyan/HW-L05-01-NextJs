import Link from "next/link";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

type Post = {
  id: number;
  title: string;
  body: string;
};

async function getPost(id: string): Promise<Post> {
  const res = await fetch(`http://localhost:3000/api/posts/${id}`, {
    cache: "no-store",
  });

  return res.json();
}

export default async function PostDetails({ params }: PageProps) {
  const { id } = await params;

  const post = await getPost(id);

  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-3xl border rounded-xl p-8 shadow-sm">

        <Link
          href="/"
          className="text-blue-600 hover:underline text-sm mb-6 inline-block"
        >
          ← Back to posts
        </Link>

        <h1 className="text-4xl font-bold mb-6">
          {post.title}
        </h1>

        <p className="text-lg text-gray-700 leading-relaxed">
          {post.body}
        </p>

      </div>
    </main>
  );
}
