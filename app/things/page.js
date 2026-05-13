import Link from "next/link";

export default function ProductsPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Products Page</h1>

      <ul>
        <li>
          <Link href="/things/chair">Chairs</Link>
        </li>

        <li>
          <Link href="/things/table">Tables</Link>
        </li>
      </ul>
    </div>
  );
}