export default function DocsPage({ params }) {

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
      }}
    >

      <h1
        style={{
          color: "darkblue",
          marginBottom: "20px",
        }}
      >
        Optional Catch-All Route
      </h1>

      <div
        style={{
          background: "#f5f5f5",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >

        <h2>Route Values:</h2>

        <h3 style={{ color: "green" }}>
          {JSON.stringify(params.slug)}
        </h3>

      </div>

      {
        params.slug ? (
          <div
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "10px",
              border: "1px solid #ddd",
            }}
          >

            <h2>Each Segment</h2>

            {params.slug.map((item, index) => (
              <div
                key={index}
                style={{
                  marginTop: "10px",
                  padding: "10px",
                  background: "#e8f0fe",
                  borderRadius: "5px",
                }}
              >
                <h3>
                  Segment {index + 1}: {item}
                </h3>
              </div>
            ))}

          </div>
        ) : (
          <h2>No Route Segments</h2>
        )
      }

    </div>
  );
}