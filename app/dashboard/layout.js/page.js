export default function DashboardLayout({
  children,
  analytics,
  team,
}) {
  return (
    <div style={{ display: "flex", gap: "20px" }}>

      {/* Main dashboard page */}
      <div style={{ flex: 2, background: "#f5f5f5", padding: "20px" }}>
        {children}
      </div>

      {/* Analytics slot */}
      <div style={{ flex: 1, background: "#e3f2fd", padding: "20px" }}>
        {analytics}
      </div>

      {/* Team slot */}
      <div style={{ flex: 1, background: "#e8f5e9", padding: "20px" }}>
        {team}
      </div>

    </div>
  );
}