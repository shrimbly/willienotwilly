import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPostSlugs, getPostBySlug } from "@/lib/mdx";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";
import { ComponentProps } from "react";
import { ArrowLeft, Linkedin, FileText } from "lucide-react";
import { XIcon } from "@/components/ui/x-icon";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { siteConfig } from "@/lib/site";

// Import custom components for MDX
import { ModelChart } from "@/components/charts/ModelChart";
import { MegaChart } from "@/components/charts/MegaChart";
import { LocalVideo } from "@/components/media/LocalVideo";
import { GptMiniGallery } from "@/components/media/GptMiniGallery";
import { SuddenJumpsGallery } from "@/components/media/SuddenJumpsGallery";
import { RockVotePrompt } from "@/components/rock-bench/RockVotePrompt";
import { RockVoteTable } from "@/components/rock-bench/RockVoteTable";
import { MobileHeader } from "@/components/ui/mobile-header";
import { getRockBenchData } from "@/lib/rockBenchData";
import { cn } from "@/lib/utils";
import { MdxPostEditor } from "@/components/dev/MdxPostEditor";

type Anchor = {
  href: string;
  label: string;
  level: number;
};

function extractAnchors(content: string): Anchor[] {
  const anchors: Anchor[] = [];
  const htmlHeadingRegex = /<h([2-4])[^>]*id="([^"]+)"[^>]*>(.*?)<\/h\1>/gim;
  let match: RegExpExecArray | null;

  while ((match = htmlHeadingRegex.exec(content))) {
    const [, levelRaw, id, labelRaw] = match;
    const level = Number(levelRaw);
    const label = labelRaw.replace(/<[^>]+>/g, "").trim();
    if (id && label) {
      anchors.push({ href: `#${id}`, label, level });
    }
  }

  if (anchors.length) return anchors;

  const markdownHeadingRegex = /^(#{2,4})\s+(.*)$/gim;
  while ((match = markdownHeadingRegex.exec(content))) {
    const [, hashes, text] = match;
    const level = hashes.length;
    const slug = text
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    anchors.push({ href: `#${slug}`, label: text.trim(), level });
  }

  return anchors;
}

type MdxImageProps = Omit<ComponentProps<typeof Image>, "alt" | "src"> & {
  alt?: string;
  src: string;
};

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  const ogImage = post.image || "/TNTR OG.jpg";

  return {
    title: post.title,
    description: post.summary,
    keywords: post.keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      url: `${siteConfig.url}/${slug}`,
      siteName: siteConfig.name,
      locale: "en_US",
      publishedTime: post.publishedTime,
      authors: [siteConfig.name],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: post.title,
      description: post.summary,
      images: [ogImage],
    },
    alternates: {
      canonical: `${siteConfig.url}/${slug}`,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Load chart data only when rendering (server-side only)
  const rockBenchData = getRockBenchData();
  const anchors = extractAnchors(post.content);

  return (
    <>
      <SiteHeader className="hidden lg:block" />
      <MobileHeader anchors={anchors} />

      <article className="mx-auto max-w-6xl px-5 pt-20 pb-8 sm:px-8 lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16 lg:px-12 lg:pt-14">
        <aside className="relative hidden lg:block">
          <nav aria-label="Table of contents" className="sticky top-28">
            <Link
              href="/"
              className="group mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:text-foreground"
            >
              <ArrowLeft
                className="size-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                strokeWidth={1.75}
              />
              Writing
            </Link>

            {anchors.length > 0 && (
              <>
                <p className="mb-3 text-xs font-medium text-foreground">
                  On this page
                </p>
                <div className="space-y-2 border-l border-border/70 pl-3.5 text-[13px] leading-snug">
                  {anchors.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "block text-muted-foreground transition-colors duration-150 hover:text-primary",
                        {
                          "pl-0": item.level === 2,
                          "pl-3 text-[12.5px]": item.level === 3,
                          "pl-6 text-[12px]": item.level === 4,
                        },
                      )}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </>
            )}

            <div className="mt-8 flex items-center gap-3.5 border-t border-border/60 pt-5">
              <a
                href={siteConfig.links.x}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                aria-label="X"
              >
                <XIcon className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
              <a
                href={siteConfig.links.resume}
                className="text-muted-foreground transition-colors duration-150 hover:text-foreground"
                aria-label="Resume"
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={1.75} />
              </a>
            </div>
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl">
          {process.env.NODE_ENV === "development" ? (
            <MdxPostEditor slug={slug} title={post.title} />
          ) : null}

          <header className="mb-10 border-b border-border/70 pb-8">
            <time className="font-mono text-xs tabular-nums text-muted-foreground">
              {post.date}
            </time>
            <h1 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-[-0.028em] text-foreground sm:text-4xl lg:text-[42px]">
              {post.title}
            </h1>
            {post.summary && (
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {post.summary}
              </p>
            )}
          </header>

          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <MDXRemote
              source={post.content}
              components={{
                img: (props: MdxImageProps) => {
                  const { alt = "", ...rest } = props;
                  return (
                    <Image
                      {...rest}
                      alt={alt}
                      width={800}
                      height={600}
                      className="squircle media-ring my-8 rounded-[18px]"
                      sizes="(max-width: 768px) 100vw, 800px"
                    />
                  );
                },
                ModelChart: (
                  props: Omit<ComponentProps<typeof ModelChart>, "data">,
                ) => <ModelChart data={rockBenchData} {...props} />,
                MegaChart: (
                  props: Omit<ComponentProps<typeof MegaChart>, "data">,
                ) => <MegaChart data={rockBenchData} {...props} />,
                LocalVideo: (props: ComponentProps<typeof LocalVideo>) => (
                  <LocalVideo {...props} />
                ),
                GptMiniGallery,
                SuddenJumpsGallery,
                RockVotePrompt,
                RockVoteTable,
              }}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [
                    [
                      rehypePrettyCode,
                      {
                        theme: "github-dark",
                        keepBackground: false,
                      },
                    ],
                  ],
                },
              }}
            />
          </div>
        </div>
      </article>

      <SiteFooter variant="static" />
    </>
  );
}
