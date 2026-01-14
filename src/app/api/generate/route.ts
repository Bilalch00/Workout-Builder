import { google } from "@ai-sdk/google";
import { generateObject } from "ai";
import { WorkoutPlanSchema } from "@/lib/schema";
import dotenv from "dotenv";

dotenv.config();

export const runtime = "nodejs";

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return new Response("Prompt is required", { status: 400 });
        }

        const { object: workoutPlan } = await generateObject({
            model: google("gemini-2.0-flash"),
            schema: WorkoutPlanSchema,
            prompt: `Create a structured workout plan based on this request: "${prompt}". 
      Ensure the plan is comprehensive, safe, and tailored to the user's goals. 
      Format the output as a multi-week, multi-day program.`,
            system: `You are an expert fitness coach and personal trainer. 
      You specialize in creating highly effective, structured workout programs. 
      Your output must strictly follow the provided JSON schema. 
      Include clear circuit labels (A, B, C...), exercise names, sets, reps, and helpful notes. 
      Clearly identify rest days.`,
        });

        return Response.json(workoutPlan);
    } catch (error: any) {
        console.error("Error generating workout plan:", error);
        return new Response(`Failed to generate workout plan: ${error.message || "Unknown error"}`, { status: 500 });
    }
}
