import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import backend from "~backend/client";

const day = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "long", day: "numeric" });

export function BlogPage() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["blog-posts"],
    queryFn: () => backend.portfolio.listBlogPosts(),
    retry: 1,
  });
  const posts = data?.posts ?? [];

  return (
    <div className="container py-20">
      <h1 className="mb-12 text-6xl sm:text-8xl">Blog</h1>

      {isLoading && <p className="text-lg">Loading posts</p>}

      {isError && (
        <div className="text-lg">
          <p className="mb-6">The posts could not be loaded. The blog service is not responding.</p>
          <Button className="h-11" onClick={() => refetch()}>Try again</Button>
        </div>
      )}

      {!isLoading && !isError && posts.length === 0 && <p className="text-lg">No posts published yet.</p>}

      <div className="max-w-4xl">
        {posts.map((post) => (
          <article key={post.id} className="border-t py-8">
            <h2 className="mb-2 text-3xl">
              <Link className="hover:underline underline-offset-4" to={`/blog/${post.slug}`}>
                {post.title}
              </Link>
            </h2>
            <p className="mb-4 text-muted-foreground">{day.format(new Date(post.createdAt))}</p>
            <p className="max-w-[65ch] text-lg">{post.excerpt || post.content.substring(0, 150) + "..."}</p>
            {post.tags.length > 0 && <p className="mt-4 font-medium">{post.tags.join(", ")}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
