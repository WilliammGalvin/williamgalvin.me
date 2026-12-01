"use client";

import SectionWrapper from "../SectionWrapper";
import Link from "next/link";
import { motion } from "framer-motion";
import { BiBook } from "react-icons/bi";
import articleData from "../../../public/medium_articles.json";

type Article = {
  title: string;
  description: string;
  read_time: number;
  link: string;
};

const articles: Article[] = articleData;

const ArticlesSection = () => {
  return (
    <SectionWrapper
      title={{
        eyebrow: "05 / Articles",
        header: "Medium articles",
        description:
          "Below are research articles that I've written about various computer science topics.",
      }}
    >
      <div className="mb-8 flex justify-center px-5">
        <Link
          href="https://medium.com/@williammgalvin"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AllArticleButtonContent />
        </Link>
      </div>

      <div className="flex flex-1 justify-center px-5 pb-16 sm:px-8">
        <ul className="grid w-full max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2">
          {articles.map((article) => {
            return (
              <li key={article.link}>
                <ArticleBlock article={article} />
              </li>
            );
          })}
        </ul>
      </div>
    </SectionWrapper>
  );
};

const ArticleBlock = ({ article }: { article: Article }) => {
  const { title, description, read_time, link } = article;

  return (
    <Link href={link} target="_blank" rel="noopener noreferrer">
      <motion.div
        className="relative inline-flex h-full w-full flex-col justify-between gap-y-8 rounded-sm border-2 border-line bg-surface p-5 shadow-hard-sm transition-shadow hover:shadow-hard"
        whileHover={{
          borderRadius: "12px",
          y: -2,
        }}
        transition={{ duration: 0.2 }}
      >
        <span
          className="absolute right-2 top-1 -translate-y-[70%] translate-x-3/4 text-xl"
          aria-hidden="true"
        >
          📌
        </span>

        <div>
          <h3 className="max-w-[350px] font-semibold leading-snug">{title}</h3>
          <span className="mt-2 block text-xs font-medium uppercase tracking-wide text-muted">
            {read_time} min read
          </span>
        </div>

        <p className="max-w-[350px] text-sm leading-relaxed text-muted">
          {description}
        </p>
      </motion.div>
    </Link>
  );
};

const AllArticleButtonContent = () => {
  return (
    <motion.div
      className="inline-flex items-center gap-x-2 rounded-full border-2 border-line bg-surface px-6 py-2 text-sm font-medium text-ink shadow-hard-sm transition-colors hover:bg-surface-muted"
      whileHover={{
        y: -1,
      }}
    >
      <BiBook className="text-accent" aria-hidden="true" />
      <span>View all articles</span>
    </motion.div>
  );
};

export default ArticlesSection;
