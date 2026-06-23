import JobCarousel from "@/components/job-carousel";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  ArrowRight,
  Award,
  Briefcase,
  Search,
  Shield,
  Target,
  Zap,
} from "lucide-react";

const features = [
  {
    title: "Pencarian Cerdas",
    description:
      "Algoritma canggih untuk menemukan pekerjaan yang sempurna sesuai dengan skill dan preferensi Anda",
    icon: <Search />,
  },
  {
    title: "Lowongan Terbaru",
    description:
      "Akses ribuan lowongan kerja terbaru dari perusahaan-perusahaan terkemuka di seluruh Indonesia",
    icon: <Briefcase />,
  },
  {
    title: "Proses Cepat",
    description:
      "Lamaran langsung tanpa proses yang rumit. Hubungi recruiter dalam hitungan menit",
    icon: <Zap />,
  },
  {
    title: "Aman & Terpercaya",
    description:
      "Privasi data Anda adalah prioritas kami. Sistem keamanan berlapis untuk melindungi informasi Anda",
    icon: <Shield />,
  },
  {
    title: "Verifikasi Perusahaan",
    description:
      "Semua perusahaan telah diverifikasi untuk memastikan Anda melamar ke tempat yang terpercaya",
    icon: <Award />,
  },
  {
    title: "Career Development",
    description:
      "Akses materi pembelajaran dan workshop untuk mengembangkan karir Anda lebih jauh",
    icon: <Target />,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen mx-auto max-w-7xl">
      <section className="container px-4 py-42 mx-auto max-w-4xl space-y-4 md:space-y-8">
        <div>
          <h2 className="text-4xl font-semibold text-center md:text-6xl">
            Temukan <span className="text-my-primary">Pekerjaan Impian</span>{" "}
            Anda di Sini
          </h2>
          <p className="mt-4 text-center md:text-lg">
            Jelajahi ribuan peluang karir dari perusahaan-perusahaan terkemuka.
            Temukan posisi yang sempurna untuk mengembangkan karir Anda.
          </p>
        </div>

        <div className="flex gap-2 justify-center flex-col md:flex-row">
          <Button
            size="lg"
            className="h-12 px-6 bg-my-primary hover:bg-gray-500"
          >
            Mulai Mencari <ArrowRight />
          </Button>
          <Button size="lg" className="h-12 px-6 hover:bg-gray-500">
            Cari Pekerjaan <Search />
          </Button>
        </div>

        <JobCarousel />
      </section>

      <section className="pb-24">
        <div className="container px-4 ">
          <div className="text-center space-y-4">
            <h2 className="font-bold text-3xl">
              Mengapa Memilih{" "}
              <span className="text-my-primary">CareerHub?</span>
            </h2>
            <p className="text-xl">
              Platform kami dirancang untuk memberikan pengalaman terbaik dalam
              mencari pekerjaan
            </p>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="border-2 group hover:border-my-primary"
              >
                <CardHeader className="space-y-4">
                  <span className="bg-my-primary/20 text-my-primary w-fit p-4 rounded-2xl group-hover:bg-my-primary/40">
                    {feature.icon}
                  </span>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
