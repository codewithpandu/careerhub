import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <section className="border-t">
      <div className="container px-4 gap-8 py-16 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-6">
          <Link href="/" className="font-semibold text-2xl block">
            <span className="font-bold me-2 bg-my-primary text-white p-2 rounded-lg">
              CH
            </span>
            CareerHub
          </Link>
          <p>
            Platform terpercaya untuk mencari pekerjaan impian Anda dan
            mengembangkan karir profesional.
          </p>

          <ul className="space-y-2">
            <li className="flex gap-2">
              <MapPin />
              <span>Jakarta, Indonesia</span>
            </li>
            <li className="flex gap-2">
              <Mail />
              <span>info@careerhub.id</span>
            </li>
            <li className="flex gap-2">
              <Phone />
              <span>+62 (21) 2345-678</span>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-xl">Untuk Pencari Kerja</h3>
          <ul className="flex flex-col">
            <Link href="/" className="hover:text-my-primary">
              Cari Pekerjaan
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Buat CV
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Tips Wawancara
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Blog Karir
            </Link>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-xl">Untuk Perusahaan</h3>
          <ul className="flex flex-col">
            <Link href="/" className="hover:text-my-primary">
              Posting Lowongan
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Paket Berlangganan
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Employer Dashboard
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Panduan Rekrutmen
            </Link>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-xl">Legal</h3>
          <ul className="flex flex-col">
            <Link href="/" className="hover:text-my-primary">
              Kebijakan Privasi
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Syarat & Ketentuan
            </Link>
            <Link href="/" className="hover:text-my-primary">
              Hubungi Kami
            </Link>
            <Link href="/" className="hover:text-my-primary">
              FAQ
            </Link>
          </ul>
        </div>
      </div>
    </section>
  );
}
