import { NextRequest, NextResponse } from "next/server";
import { createTaskSchema } from "@/lib/validations";
import { Task } from "@/types/task";

const tasks: Task[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = createTaskSchema.safeParse(body);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          success: false,
          error: "Validation failed",
          details: errors,
        },
        { status: 400 }
      );
    }

    const newTask: Task = {
      id: String(Date.now()),
      ...result.data,
      createdAt: new Date().toISOString(),
    };

    tasks.push(newTask);

    return NextResponse.json(
      {
        success: true,
        data: newTask,
        message: "Task created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON in request body",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    data: tasks,
    total: tasks.length,
  });
}
