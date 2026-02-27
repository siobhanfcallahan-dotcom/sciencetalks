import { NextRequest, NextResponse } from "next/server";
import { searchEvidence } from "@/lib/knowledge-base";

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        { error: "Please provide a valid question." },
        { status: 400 }
      );
    }

    if (query.trim().length > 500) {
      return NextResponse.json(
        { error: "Question is too long. Please keep it under 500 characters." },
        { status: 400 }
      );
    }

    // Search our evidence knowledge base
    const result = searchEvidence(query.trim());

    if (!result) {
      return NextResponse.json(
        {
          error: null,
          result: null,
          message:
            "We don't have a research evaluation for that specific topic yet. Try asking about: creatine, intermittent fasting, vitamin D, meditation, melatonin, ice baths, turmeric, ketogenic diet, acupuncture, ashwagandha, omega-3, or magnesium for sleep.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json({ error: null, result, message: null });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
