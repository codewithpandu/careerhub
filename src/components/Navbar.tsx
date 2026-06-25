import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed bg-white border-2 w-full">
      <div className="container p-4 max-w-5xl mx-auto flex justify-between items-center">
        <Link href="/" className="font-semibold text-md">
          <span className="font-bold me-2 bg-my-primary text-white p-2 rounded-lg">
            CH
          </span>
          CareerHub
        </Link>

        <div className="space-x-4">
          <Link href="/login">Login</Link>
          <Link
            href="/signup"
            className="bg-my-primary text-white py-2 px-4 rounded-lg"
          >
            Daftar Gratis
          </Link>
        </div>
      </div>
    </nav>
  );
}
