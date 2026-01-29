"use client";

import { useState, ChangeEvent } from "react";
import Link from "next/link";

interface NewSnippetForm {
    title: string;
    language: string;
    code: string;
    tags: string;
}

export default function NewSnippetPage() {
    const [form, setForm] = useState<NewSnippetForm>({
        title: "",
        language: "",
        code: "",
        tags: "",
    });

    function handleChange(
        e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }

    async function submit() {
        const payload = {
            ...form,
            tags: form.tags
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean),
        };

        await fetch("/api/snippets", {
            method: "POST",
            body: JSON.stringify(payload),
        });

        window.location.href = "/";
    }

    return (
        <main className="min-h-screen p-6 bg-gray-50">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">➕ New Snippet</h1>
                <Link
                    href="/"
                    className="text-sm text-gray-600 hover:underline"
                >
                    ⬅ Back
                </Link>
            </div>

            <div className="bg-white border rounded p-6 max-w-xl mx-auto space-y-4">
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="Title"
                    className="border p-2 w-full rounded"
                />

                <input
                    name="language"
                    value={form.language}
                    onChange={handleChange}
                    placeholder="Language (e.g. C#, JS)"
                    className="border p-2 w-full rounded"
                />

                <input
                    name="tags"
                    value={form.tags}
                    onChange={handleChange}
                    placeholder="Tags (comma separated)"
                    className="border p-2 w-full rounded"
                />

                <textarea
                    name="code"
                    value={form.code}
                    onChange={handleChange}
                    placeholder="Your code here..."
                    className="border p-2 w-full h-48 font-mono rounded"
                />

                <div className="flex justify-end gap-2">
                    <Link
                        href="/"
                        className="px-4 py-2 border rounded hover:bg-gray-100"
                    >
                        Cancel
                    </Link>

                    <button
                        onClick={submit}
                        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
                    >
                        Save
                    </button>
                </div>
            </div>
        </main>
    );
}
