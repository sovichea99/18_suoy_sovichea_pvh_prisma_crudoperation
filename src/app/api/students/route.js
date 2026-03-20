import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET(request) {
    const {searchParams} = new URL(request.url);

    const name = searchParams.get("name");

    const searchStudent = await prisma.studentTable.findMany({
        where: {
            name: {
                contains: name,
                mode: "insensitive"
            }
        }
    })
    return NextResponse.json({
        status: 200,
        message: "student fetched successfully!",
        payload: searchStudent
    })
}

//get all student
// export async function GET() {
//     const students = await prisma.studentTable.findMany({
//     orderBy: {
//       id: "asc",
//     },
//   });
//   return NextResponse.json(students);
// }

export async function POST(request) {
  const body = await request.json();
  const addStudent = await prisma.studentTable.create({
    data: {
      name: body.name,
      gender: body.gender,
      email: body.email,
      class: body.class,
    },
  });
  return NextResponse.json({
    status: 201,
    message: "student added successfully!",
    payload: addStudent,
  });
}