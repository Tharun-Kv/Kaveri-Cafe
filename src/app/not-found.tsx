import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="menu-empty inner-page">
      <span className="empty-flower">✳</span>
      <h1>That little page wandered off.</h1>
      <p>Let’s find our way back to something lovely.</p>
      <Link href="/" className="button button-dark"><ArrowLeft size={15} /> Back home</Link>
    </div>
  );
}
