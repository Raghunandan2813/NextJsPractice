

import axios from "axios";

export default async function Users() {
    // The API returns an array of posts, so we need to handle it as an array.
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
    await new Promise((resolve) => setTimeout(resolve, 5000));

    const posts = response.data;

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-slate-200 p-8 font-sans">
            <div className="max-w-6xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                        User Feed
                    </h1>
                    <p className="text-slate-500 mt-2">Latest posts from the community</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post: any) => (
                        <div
                            key={post.id}
                            className="relative group overflow-hidden rounded-2xl bg-slate-900/40 border border-slate-800 p-6 transition-all duration-300 hover:bg-slate-900/60 hover:border-blue-500/30 hover:-translate-y-1 shadow-xl shadow-black/20"
                        >
                            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/0 group-hover:bg-blue-500/50 transition-colors" />

                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-xs font-bold text-blue-400">
                                    {post.userId}
                                </div>
                                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    Post ID: {post.id}
                                </span>
                            </div>

                            <h2 className="text-lg font-semibold text-slate-100 mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                                {post.title}
                            </h2>

                            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                                {post.body}
                            </p>

                            <div className="mt-6 flex items-center text-blue-400 text-xs font-bold cursor-pointer group/link">
                                READ MORE
                                <svg className="w-4 h-4 ml-1 transform group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

