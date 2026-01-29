import Link from "next/link";
import { SnippetApiResponse, Snippet } from "@/lib/types";

interface HomeSearchParams {
    page?: string;
    q?: string;
    language?: string;
    tag?: string;
}

async function getSnippets(params: {
    page: number;
    limit: number;
    q?: string;
    language?: string;
    tag?: string;
}): Promise<SnippetApiResponse> {
    const query = new URLSearchParams(
        Object.entries(params).reduce((acc, [k, v]) => {
            if (v !== undefined && v !== "") acc[k] = String(v);
            return acc;
        }, {} as Record<string, string>)
    ).toString();

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/snippets?${query}`, {
        cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch snippets");

    return res.json();
}

function buildPages(current: number, total: number): (number | "...")[] {
    const pages: (number | "...")[] = [];
    const delta = 1;

    for (let i = 1; i <= total; i++) {
        if (
            i === 1 ||
            i === total ||
            (i >= current - delta && i <= current + delta)
        ) {
            pages.push(i);
        } else if (pages[pages.length - 1] !== "...") {
            pages.push("...");
        }
    }
    return pages;
}

export default async function Home({
                                       searchParams,
                                   }: {
    searchParams: HomeSearchParams;
}) {
    const page = Number(searchParams.page || 1);
    const q = searchParams.q || "";
    const language = searchParams.language || "";
    const tag = searchParams.tag || "";

    const result = await getSnippets({
        page,
        limit: 5,
        q,
        language,
        tag,
    });

    const pages = buildPages(page, result.totalPages);

    return (
        <main className="min-h-screen p-6 bg-gray-50">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-3xl font-bold">📚 Code Snippets</h1>

                <Link
                    href="/snippets/new"
                    className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                >
                    ➕ New Snippet
                </Link>
            </div>

            {/* 🔍 Search + Filter */}
            <form className="flex gap-2 mb-6">
                <input
                    name="q"
                    defaultValue={q}
                    placeholder="Search code / title..."
                    className="border p-2 flex-1 rounded"
                />
                <input
                    name="language"
                    defaultValue={language}
                    placeholder="Language (e.g. C#, JS)"
                    className="border p-2 w-40 rounded"
                />
                <input
                    name="tag"
                    defaultValue={tag}
                    placeholder="Tag"
                    className="border p-2 w-32 rounded"
                />
                <button className="bg-black text-white px-4 rounded">Search</button>
            </form>

            {/* 📄 List */}
            <div className="space-y-4">
                {result.data.map((s: Snippet) => (
                    <div key={s._id} className="border rounded p-4 bg-white">
                        <div className="flex justify-between">
                            <b>{s.title}</b>
                            <span className="text-sm text-gray-500">{s.language}</span>
                        </div>
                        <pre className="bg-gray-100 p-3 mt-2 text-sm overflow-x-auto">
              {s.code}
            </pre>
                        {s.tags && s.tags.length > 0 && (
                            <div className="mt-2 text-xs text-gray-500">
                                Tags: {s.tags.join(", ")}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* 🔢 Pagination */}
            <div className="flex justify-center gap-2 mt-6 flex-wrap">
                {pages.map((p, i) =>
                        p === "..." ? (
                            <span key={`ellipsis-${i}`} className="px-3 py-1 text-gray-500">
              ...
            </span>
                        ) : (
                            <Link
                                key={p}
                                href={`/?page=${p}&q=${q}&language=${language}&tag=${tag}`}
                                className={`px-3 py-1 border rounded ${
                                    p === page ? "bg-black text-white" : "hover:bg-gray-100"
                                }`}
                            >
                                {p}
                            </Link>
                        )
                )}
            </div>
        </main>
    );
}
