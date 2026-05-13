const blogs = [
  {
    slug: "react-basics",
    title: "React Basics",
    content: "React is a JavaScript library.",
  },

  {
    slug: "nextjs-routing",
    title: "Next.js Routing",
    content: "Next.js supports file based routing.",
  },

  {
    slug: "javascript-tips",
    title: "JavaScript Tips",
    content: "JavaScript is very powerful.",
  },
];

export default function BlogDetails({ params }) {

  const blog = blogs.find(
    (item) => item.slug === params.slug
  );

  if (!blog) {
    return <h1>Blog Not Found</h1>;
  }

  return (
    <div style={{ padding: "40px" }}>
    <h2>tamilnadu</h2>

    

    </div>
  );
}