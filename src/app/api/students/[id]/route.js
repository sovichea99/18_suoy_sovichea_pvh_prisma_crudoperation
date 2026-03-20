import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET(_,{params}) {
    const { id } = await params;
    const getStudentById = await prisma.studentTable.findUnique({
        where: {id : +id}
    })
    return NextResponse.json({
        status: 200,
        message: "student fetched successfully!",
        payload: getStudentById
    })
}

export async function  PUT(request, {params}) {
    const { id } = params;
    const body = await request.json();
    const updateStudent = await prisma.studentTable.update({
        where: {id: +id},
        data: {
            name: body.name,
            gender: body.gender,
            email: body.email,
            class: body.class
        }
    })
    return NextResponse.json({
        status: 200,
        message: "student updated successfully!",
        payload: updateStudent
    })
}

export async function DELETE(_,{params}) {
    const { id } = await params;
    await prisma.studentTable.delete({
        where: { id: +id}
    })
    return NextResponse.json({
        status: 200,
        message: `student id:(${id}) has been deleted!`,
    })
}

