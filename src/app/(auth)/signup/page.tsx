"use client";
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
import { useState } from "react";

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => e.preventDefault();

  return (
    <section className="flex justify-center items-center h-full min-h-screen px-4">
      <Card className="border w-full max-w-md shadow-xl">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">SignUp</CardTitle>
          <CardDescription>
            Buat akun baru untuk mengakses aplikasi
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                type="text"
                id="name"
                placeholder="Jhon Doe"
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                type="text"
                id="email"
                placeholder="yourmail@email.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input type="password" id="password" />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-my-primary"
              onChange={(e) => setPassword(e.target.value)}
            >
              SignUp
            </Button>
          </CardContent>
        </form>
        <CardFooter className="flex justify-center gap-1 -mt-4">
          <p>Sudah memiliki akun?</p>
          <Link href="/login" className="font-medium text-my-primary">
            Login
          </Link>
        </CardFooter>
      </Card>
    </section>
  );
}
