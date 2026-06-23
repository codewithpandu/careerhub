import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LogIn() {
  return (
    <section className="flex justify-center items-center h-full min-h-screen">
      <div className="">
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Masuk dengan akun untuk mengakses aplikasi
            </CardDescription>
          </CardHeader>
          <form action="">
            <CardContent></CardContent>
          </form>
        </Card>
      </div>
    </section>
  );
}
