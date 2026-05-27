type PostMeta = {
  slug: string;
  pubDate: string;
  category: string;
  title: string;
  teaser: string;
  id: number | string;
};

type Post = {
  frontmatter: PostMeta;
};

type Props = {
  post: Post;
};

export default function PostCard({ post }: Props) {
  const postMeta = post.frontmatter;

  const dateOptions: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  const formattedDate = new Date(postMeta.pubDate);
  const isoDate = formattedDate.toISOString().split("T")[0];

  return (
    <article>
      <a
        href={`/notes/${postMeta.slug}`}
        className="no-underline before:content-[''] before:absolute before:w-full before:h-full before:inset-0 hover:before:bg-dove-gray/40 relative grid py-4 md:py-8 gap-2 md:gap-6 grid-rows-2 text-jet-black/60 text-sm border-t border-dove-gray"
      >
        <header className="z-2 grid grid-cols-1 md:grid-cols-[6.5rem_1fr] gap-4">
          <time dateTime={isoDate}>
            {formattedDate.toLocaleDateString("en-GB", dateOptions)}
          </time>

          <div>
            <p className="uppercase text-persimmon text-sm">
              {postMeta.category}
            </p>

            <h3 className="text-h3 font-display text-jet-black">
              {postMeta.title} {postMeta.id}
            </h3>
          </div>
        </header>

        <div className="z-2 ml-0 md:ml-30">
          <p>{postMeta.teaser}</p>
        </div>
      </a>
    </article>
  );
}
