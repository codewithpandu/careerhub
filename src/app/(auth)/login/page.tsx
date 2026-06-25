import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

export default function LogIn() {
  return (
    <section className="flex justify-center items-center h-full min-h-screen px-4">
      <Card className="border w-full max-w-md shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Login</CardTitle>
          <CardDescription>
            Masuk dengan akun untuk mengakses aplikasi
          </CardDescription>
        </CardHeader>
        <form action="">
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input type="text" id="email" placeholder="yourmail@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input type="password" id="password" />
            </div>
            <Button type="submit" size="lg" className="w-full bg-my-primary">
              SignIn
            </Button>
          </CardContent>
        </form>
        <CardFooter className="flex justify-center gap-1 -mt-4">
          <p>Belum memiliki akun?</p>
          <Link href="/signup" className="font-medium text-my-primary">
            SignUp
          </Link>
        </CardFooter>
      </Card>
    </section>
  );
}
