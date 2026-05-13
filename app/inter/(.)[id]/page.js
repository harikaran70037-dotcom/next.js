export default function inter({ params }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >

      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "300px",
        }}
      >
        <h2>Quick View Modal</h2>
        <p>inter ID: {params.id}</p>

        <button onClick={() => history.back()}>
          Close
        </button>

      </div>

    </div>
  );
}