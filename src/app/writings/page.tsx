import { Container } from "@/components/container";
import { ContentPage } from "@/components/content-page";
import BlurFade from "@/components/magicui/blur-fade";
import { PageHeader } from "@/components/page-header";
import { FEATURE_FLAGS } from "@/lib/flags";
import { pageMetadata } from "@/lib/page-metadata";
import { getSortedPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

const description = "Thoughts on software development, life, and more.";

export const metadata = pageMetadata(
  "Writings",
  description,
  "/writings",
  "/writings/opengraph-image",
);

const PAGE_SIZE = 5;
const BLUR_FADE_DELAY = 0.04;

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  if (!FEATURE_FLAGS.blog) {
    notFound();
  }

  const { page: pageParam } = await searchParams;

  const sortedPosts = getSortedPosts();

  const totalPages = Math.max(1, Math.ceil(sortedPosts.length / PAGE_SIZE));
  const requestedPage = Number.parseInt(pageParam ?? "", 10);
  const currentPage = Number.isNaN(requestedPage)
    ? 1
    : Math.min(Math.max(requestedPage, 1), totalPages);
  const paginatedPosts = sortedPosts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <ContentPage>
      <PageHeader title="Writings" />
      <Container className="border-t">
        <div className="max-w-(--measure)">
          <BlurFade delay={BLUR_FADE_DELAY * 2}>
            <p className="mb-8 text-small text-muted-foreground">
              My thoughts on software development, life, and more.
            </p>
          </BlurFade>

          {paginatedPosts.length > 0 ? (
            <>
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <ol className="flex flex-col gap-5">
                  {paginatedPosts.map((post, id) => {
                    const { slug } = post;
                    const indexNumber = (currentPage - 1) * PAGE_SIZE + id + 1;
                    return (
                      <li key={slug}>
                        <BlurFade delay={BLUR_FADE_DELAY * 3 + id * 0.05}>
                          <Link
                            className="group flex cursor-pointer items-start gap-x-2"
                            href={`/writings/${slug}`}
                          >
                            <span className="mt-1.25 font-mono text-caption font-medium tabular-nums">
                              {String(indexNumber).padStart(2, "0")}.
                            </span>
                            <div className="flex flex-1 flex-col gap-y-2">
                              <h2 className="font-sans text-h3">
                                <span className="transition-colors group-hover:text-foreground">
                                  {post.title}
                                  <ChevronRight
                                    className="ml-1 inline-block size-4 -translate-x-2 stroke-3 text-muted-foreground opacity-0 transition-[opacity,translate] duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                                    aria-hidden
                                  />
                                </span>
                              </h2>
                              <p className="text-caption text-muted-foreground">
                                {formatDate(post.publishedAt)}
                              </p>
                            </div>
                          </Link>
                        </BlurFade>
                      </li>
                    );
                  })}
                </ol>
              </BlurFade>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <BlurFade delay={BLUR_FADE_DELAY * 4}>
                  <nav
                    aria-label="Pagination"
                    className="mt-8 flex flex-row items-center justify-between gap-3"
                  >
                    <div className="text-small text-muted-foreground">
                      Page {currentPage} of {totalPages}
                    </div>
                    <div className="flex gap-2 sm:justify-end">
                      {currentPage > 1 ? (
                        <Link
                          href={`/writings?page=${currentPage - 1}`}
                          className="flex h-8 w-fit items-center justify-center rounded-md border border-border px-2 text-small transition-colors hover:bg-muted/50 pointer-coarse:min-h-(--control-touch)"
                        >
                          Previous
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="flex h-8 w-fit cursor-not-allowed items-center justify-center rounded-md border border-border px-2 text-small opacity-50 pointer-coarse:min-h-(--control-touch)"
                        >
                          Previous
                        </span>
                      )}
                      {currentPage < totalPages ? (
                        <Link
                          href={`/writings?page=${currentPage + 1}`}
                          className="flex h-8 w-fit items-center justify-center rounded-md border border-border px-2 text-small transition-colors hover:bg-muted/50 pointer-coarse:min-h-(--control-touch)"
                        >
                          Next
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="flex h-8 w-fit cursor-not-allowed items-center justify-center rounded-md border border-border px-2 text-small opacity-50 pointer-coarse:min-h-(--control-touch)"
                        >
                          Next
                        </span>
                      )}
                    </div>
                  </nav>
                </BlurFade>
              )}
            </>
          ) : (
            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <div className="flex flex-col items-center justify-center rounded-md border border-border px-4 py-12">
                <p className="text-center text-muted-foreground">
                  No writings yet. Check back soon!
                </p>
              </div>
            </BlurFade>
          )}
        </div>
      </Container>
    </ContentPage>
  );
}
