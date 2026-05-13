import Link from "next/link";

export default function inter() {
  return (
    <div style={{ padding: "40px" }}>

      <h1>Products</h1>

      <ul>
        <li><Link href="/inter/1">Luxury Sofa</Link></li>
        <li><Link href="/inter/2">Wooden Chair</Link></li>
      </ul>

    </div>
  );
}