"use client";
import { useEffect, useState } from "react";

type Issue = {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
};

export default function Home() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    const res = await fetch("/api/issues");
    setIssues(await res.json());
  }
  useEffect(() => { load(); }, []);

  async function createIssue(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/issues", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description: desc }),
    });
    setSaving(false);
    if (res.ok) {
      setTitle(""); setDesc(""); await load();
    } else {
      const msg = await res.json().catch(() => ({}));
      alert(msg?.error ?? "Failed to create issue");
    }
  }

  return (
    <main className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Bugflow — Issues</h1>

      <form onSubmit={createIssue} className="space-y-2">
        <input
          className="border p-2 w-full rounded"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="border p-2 w-full rounded"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <button
          disabled={saving}
          className="px-3 py-2 rounded bg-black text-white disabled:opacity-50"
        >
          {saving ? "Creating..." : "Create issue"}
        </button>
      </form>

      <ul className="divide-y border rounded">
        {issues.map((i) => (
          <li key={i.id} className="p-3">
            <div className="font-medium">{i.title}</div>
            <div className="text-sm text-gray-600">{i.description}</div>
            <div className="text-xs text-gray-500 mt-1">
              {new Date(i.createdAt).toLocaleString()}
            </div>
          </li>
        ))}
        {issues.length === 0 && (
          <li className="p-3 text-sm text-gray-500">No issues yet.</li>
        )}
      </ul>
    </main>
  );
}
