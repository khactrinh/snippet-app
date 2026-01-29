import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Snippet from "@/lib/models/Snippet";

/*export async function GET() {
    await connectDB();
    const snippets = await Snippet.find().sort({ createdAt: -1 });
    return NextResponse.json(snippets);
}*/


export async function GET(req: Request) {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 5);
    const q = searchParams.get("q") || "";
    const language = searchParams.get("language") || "";
    const tag = searchParams.get("tag") || "";

    const skip = (page - 1) * limit;

    const filter: Record<string, unknown> = {};

    if (q) {
        filter.$or = [
            { title: { $regex: q, $options: "i" } },
            { code: { $regex: q, $options: "i" } },
        ];
    }

    if (language) filter.language = language;
    if (tag) filter.tags = tag;

    const [snippets, total] = await Promise.all([
        Snippet.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
        Snippet.countDocuments(filter),
    ]);

    return NextResponse.json({
        data: snippets,
        total,
        page,
        totalPages: Math.ceil(total / limit),
    });
}

export async function POST(req: Request) {
    await connectDB();
    const data = await req.json();
    const snippet = await Snippet.create(data);
    return NextResponse.json(snippet);
}
