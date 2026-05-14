import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
};

async function getPosts(): Promise<Post[]> {
  const res = await fetch("http://localhost:3000/api/posts", {
    cache: "no-store",
  });

  const posts = await res.json();
  return posts.slice(0, 5);
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="w-full max-w-3xl">

        <h1 className="text-4xl font-bold mb-10 text-center">
          Blog Posts
        </h1>

        <div className="space-y-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="border p-6 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <Link href={`/posts/${post.id}`}>
                <h2 className="text-2xl font-semibold text-blue-600 hover:underline mb-2">
                  {post.title}
                </h2>
              </Link>

              <p className="text-gray-700 leading-relaxed">
                {post.body}
              </p>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
