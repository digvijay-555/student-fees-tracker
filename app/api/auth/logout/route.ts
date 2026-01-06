// import { NextResponse } from "next/server";

// export async function POST() {
//   const response = NextResponse.json(
//     { message: "Logged out successfully" },
//     { status: 200 }
//   );

//   // 🔥 clear JWT cookie
//   response.cookies.set("token", "", {
//     httpOnly: true,
//     expires: new Date(0),
//     path: "/",
//   });

//   return response;
// }

import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json(
    { message: "Logged out successfully" },
    { status: 200 }
  );

  response.cookies.set({
    name: "token",
    value: "",
    httpOnly: true,
    expires: new Date(0),
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}
