import { PostTodoBox } from '@/features/posts/components/post-todo-box'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="p-6">
        <PostTodoBox />
      </div>
    </div>
  )
}
