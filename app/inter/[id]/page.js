export default function ProductPage({ params }) {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Full Product Page</h1>
      <h2>Product ID: {params.id}</h2>
    </div>
  );
}