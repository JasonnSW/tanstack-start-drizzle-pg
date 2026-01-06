import { PostList } from '@/features/posts/components/post-list'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Posts</h1>
        <PostList />
      </div>
    </div>
  )
}
