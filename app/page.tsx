"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export default function AuthButton() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 px-6 py-4 rounded-2xl shadow-lg w-full max-w-md mx-auto">
        <div>
          <p className="text-white font-medium">
            Welcome,{" "}
            <span className="text-blue-400 font-semibold">
              {session.user?.name}
            </span>
          </p>
          <p className="text-zinc-400 text-sm">
            You’re signed in with Google
          </p>
        </div>
        <button
          onClick={() => signOut()}
          className="bg-red-600 hover:bg-red-700 transition-colors text-white font-semibold px-4 py-2 rounded-lg shadow-md"
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
  <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <h2 className="text-2xl font-semibold text-white">Welcome 👋</h2>
      <p className="text-zinc-400 text-sm">
        Sign in with Google to continue
      </p>
      <button
        onClick={() => signIn("google")}
        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium px-6 py-3 rounded-lg shadow-md"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 488 512"
          className="w-5 h-5"
          fill="currentColor"
        >
          <path d="M488 261.8c0-17.8-1.6-35.1-4.6-51.8H249v98h135.9c-5.9 31.8-23.3 58.7-49.7 76.8v63h80.5c47-43.3 74.3-107.2 74.3-186z" />
          <path d="M249 492c66.7 0 122.7-22.1 163.6-59.9l-80.5-63c-22.4 15-51 24-83.1 24-63.9 0-118.1-43.1-137.3-101.4h-82v63.8C72.8 440.7 153.4 492 249 492z" />
          <path d="M111.7 291.7c-4.8-15-7.5-31-7.5-47.7s2.7-32.7 7.5-47.7v-63.8h-82C13 170.3 0 208.9 0 249s13 78.7 29.7 116.4l82-63.7z" />
          <path d="M249 97.9c36.3 0 68.7 12.5 94.2 37.1l70.4-70.4C371.7 24.4 315.7 0 249 0 153.4 0 72.8 51.3 29.7 132.6l82 63.8C130.9 141 185.1 97.9 249 97.9z" />
        </svg>
        Sign in with Google
      </button>
    </div>
  );
}
