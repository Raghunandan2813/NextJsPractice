import axios from "axios";

export default async function Users() {
    const response = await axios.get("https://jsonplaceholder.typicode.com/posts")

    const posts = response.data;
    return <div>
        {posts.map((post: any) => (
            <div key={post.id}>
                {post.id}
                {post.title}
                {post.body}
            </div>
        ))}

    </div>
}