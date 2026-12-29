import { motion } from 'framer-motion';
import { aboutData, isPlaceholderText, showIfRealOrDev } from '../../data/aboutData';

export function AboutBlog() {
  const visiblePosts = aboutData.blog.items.filter((post) => {
    const hasPlaceholder =
      isPlaceholderText(post.title) || isPlaceholderText(post.excerpt);
    return showIfRealOrDev(hasPlaceholder);
  });

  if (visiblePosts.length === 0) {
    return null;
  }

  return (
    <section className="bg-cream py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-maroon">
            {aboutData.blog.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-ink sm:text-5xl">
            {aboutData.blog.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-maroon/15 bg-white shadow-sm"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <div className="flex flex-1 flex-col p-6">
                {post.category && (
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon">
                    {post.category}
                  </p>
                )}
                <h3 className="mt-2 font-serif text-2xl text-ink">
                  {post.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-ink/80">
                  {post.excerpt}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
