import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/shared/Container";
import { buildMetadata } from "@/lib/metadata";
import { getPublicPost } from "@/lib/public-content";
import { formatDate, safeImageSrc } from "@/lib/helpers";

export const revalidate = 30;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) return buildMetadata({ title: "Article not found", noIndex: true });
  return buildMetadata({
    title: post.title,
    description: post.excerpt ?? undefined,
    path: `/blog/${slug}`,
    image: safeImageSrc(post.cover_image),
  });
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const post = await getPublicPost(slug);
  if (!post) notFound();
  const cover = safeImageSrc(post.cover_image);

  return (
    <article className="py-20 sm:py-28">
      <Container size="narrow">
        <Link href="/blog" className="text-xs uppercase tracking-[.2em] text-white/40 hover:text-white">← ProjectDelta journal</Link>
        <h1 className="mt-5 break-words text-4xl font-semibold tracking-tight sm:text-6xl">{post.title}</h1>
        <p className="mt-6 text-lg text-white/55">{post.excerpt}</p>
        <p className="mt-5 text-xs text-white/40">{formatDate(post.published_at ?? post.created_at)}</p>
        {cover ? (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl bg-white/5">
            <Image src={cover} alt="" fill priority sizes="(min-width: 896px) 832px, 100vw" className="object-cover" />
          </div>
        ) : null}
        <div className="mt-12 whitespace-pre-wrap break-words border-t border-white/10 pt-10 text-base leading-8 text-white/75">{post.content}</div>
      </Container>
    </article>
  );
}
