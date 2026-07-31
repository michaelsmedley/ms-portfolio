import type { JSX } from "astro/jsx-runtime";
import PostCard, { type Post } from "../Cards/PostCard/PostCard";
import { useMemo, useState } from "react";

export default function NotesFilter({
  categories,
  posts,
}: {
  categories: string[];
  posts: Post[];
}): JSX.Element {
  const [category, setCategory] = useState<string | null>(null);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>(posts);

  const toggleCategory = (cat: string): void => {
    setCategory(category == cat ? null : cat);
  };

  useMemo(() => {
    if (!category) {
      setFilteredPosts(posts);
      return;
    }

    const postsToFilter = posts.filter((post) => {
      return post.frontmatter.category == category;
    });
    setFilteredPosts(postsToFilter);
  }, [category]);
  return (
    <>
      {categories.length > 0 && (
        <section className="px-4 my-5">
          <div className="container-sm overflow-x-auto scrollbar-thin">
            <ul className="flex gap-4">
              {categories.map((cat: string) => (
                <li key={cat}>
                  <button
                    onClick={() => toggleCategory(cat)}
                    className={`button-style hover:border-persimmon hover:text-persimmon cursor-pointer ${cat == category ? "border-persimmon text-persimmon" : ""}`}
                    aria-pressed={cat == category}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="px-4 my-5 mb-20">
        <div className="container-sm">
          {filteredPosts.length == 0 && <p>Hmm, nothing to see here</p>}

          {filteredPosts.length > 0 && (
            <ul aria-live="polite">
              {filteredPosts.map((post) => (
                <li key={post.frontmatter.id}>
                  <PostCard post={post} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
