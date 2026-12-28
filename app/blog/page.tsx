import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/shared/Container";
import { buildMetadata } from "@/lib/metadata";
import { getPublicPosts } from "@/lib/public-content";
import { formatDate, safeImageSrc } from "@/lib/helpers";

export const metadata = buildMetadata({ title: "Blog", description: "Insights, ideas, and updates from ProjectDelta.", path: "/blog" });
export const revalidate = 30;

export default async function BlogPage() {
  const posts = await getPublicPosts();
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <p className="text-xs uppercase tracking-[.2em] text-white/40">ProjectDelta journal</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Ideas in motion.</h1>
        <p className="mt-5 max-w-2xl text-white/55">Perspectives on software, design, and building better digital experiences.</p>
        {posts.length ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => {
              const cover = safeImageSrc(post.cover_image);
              return (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group rounded-2xl border border-white/10 p-6 hover:-translate-y-1 hover:border-white/30">
                  {cover ? (
                    <span className="relative mb-5 block aspect-[16/10] overflow-hidden rounded-xl bg-white/5">
                      <Image src={cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </span>
                  ) : null}
                  <p className="text-xs text-white/40">{formatDate(post.published_at ?? post.created_at)}</p>
                  <h2 className="mt-4 break-words text-2xl font-medium">{post.title}</h2>
                  <p className="mt-3 text-sm text-white/55">{post.excerpt}</p>
                  <span className="mt-6 inline-block text-sm">Read article →</span>
                </Link>
              );
            })}
          </div>
        ) : (
          <p className="mt-14 rounded-2xl border border-white/10 p-8 text-white/55">New articles are coming soon. Check back shortly.</p>
        )}
      </Container>
    </section>
  );
}
