import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";


export default function Login() {
  return (
    <div className="bg-purple-200 h-screen w-screen font-mono flex items-center justify-center">
      <div className="bg-purple-300 w-[30rem] h-[20rem] flex flex-col rounded-xl p-5 shadow-lg">
        <h1 className="text-center text-neutral-900 text-2xl font-bold mb-4">TELA DE LOGIN</h1>
        <div className="flex flex-col gap-5">
          <Input
            className="border border-neutral-400 rounded-md p-2 mt-2 placeholder-neutral-600 bg-neutral-100"
            type="email"
            placeholder="Email"
          />
          <Input
            className="border border-neutral-400 rounded-md p-2 mt-2 placeholder-neutral-600 bg-neutral-100"
            type="password"
            placeholder="Password"
          />
          <Link
            href="/home"
            className="mt-6 bg-pink-200 text-neutral-900 rounded-md p-2 text-center hover:bg-pink-100 transition-colors"
          >
            LOGIN
          </Link>
        </div>
      </div>
    </div>
  );
}
