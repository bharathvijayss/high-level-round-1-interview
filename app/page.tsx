import { MOCK_DATA } from "@/lib/mock_data";
import Image from "next/image";
import { FaRegCommentDots, FaRegThumbsUp, FaShare } from "react-icons/fa";

const createdAtFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

function formatCreatedAt(createdAt: string) {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return createdAt;

  return createdAtFormatter.format(date);
}

export default function Home() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {MOCK_DATA.map((post, index) => {
        return (
          <article
            key={post.id}
            className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5"
          >
            <div className="p-4">
              <div className="flex items-start gap-3">
                <Image
                  src={post.author_avatar}
                  alt={post.author_name}
                  width={48}
                  height={48}
                  className="h-12 w-12 flex-none rounded-full object-cover ring-1 ring-black/10"
                  sizes="48px"
                  priority={index === 0}
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="truncate text-sm font-semibold text-gray-900">
                      {post.author_name}
                    </h2>
                    <time
                      className="flex-none text-xs text-gray-500"
                      dateTime={post.createdAt}
                      title={post.createdAt}
                    >
                      {formatCreatedAt(post.createdAt)}
                    </time>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-gray-800">
                    {post.post_content}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-100">
              <Image
                src={post.post_thumbnail}
                alt="Post thumbnail"
                width={1200}
                height={630}
                className="h-auto w-full object-cover"
                sizes="(max-width: 768px) 100vw, 672px"
              />
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-gray-100 px-4 py-3">
              <div className="text-sm text-gray-600">
                {post.comment_count.toLocaleString()} comments
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <FaRegThumbsUp className="h-4 w-4" />
                  Like
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <FaRegCommentDots className="h-4 w-4" />
                  Comment
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
                >
                  <FaShare className="h-4 w-4" />
                  Share
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
