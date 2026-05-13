export default function DocsPage({ params }) {

  return (
    <div style={{ padding: "40px" }}>

      <h1>Catch All Route</h1>
      <h1>tamilnadu</h1>

      <h2>{JSON.stringify(params.slug)}</h2>

    </div>
  );
}