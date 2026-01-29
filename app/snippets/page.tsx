async function getSnippets() {
    const res = await fetch("http://localhost:3000/api/snippets", { cache: "no-store" });
    return res.json();
}

export default async function Page() {
    const snippets = await getSnippets();

    return (
        <div className="p-6">
            <h1 className="text-xl font-bold">Snippets</h1>
            {snippets.map((s:any)=>(
                <div key={s._id} className="border p-3 mt-2">
                    <b>{s.title}</b> ({s.language})
                    <pre className="bg-gray-100 p-2 mt-2">{s.code}</pre>
                </div>
            ))}
        </div>
    );
}
