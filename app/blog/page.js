import Link from "next/link";

export default function BlogPage() {

  const blogs = [
    {
      slug: "react-basics",
      title: "React Basics",
    },
    {
      slug: "nextjs-routing",
      title: "Next.js Routing",
    },
    {
      slug: "javascript-tips",
      title: "JavaScript Tips",
    },
  ];

  return (
    <div style={{ padding: "40px" }}>

      <h1>Blog Page</h1>

      {blogs.map((blog) => (
        <Link
          key={blog.slug}
          href={`/blog/${blog.slug}`}
        >
          <p>{blog.title}</p>
        </Link>
      ))}

    </div>
  );
}