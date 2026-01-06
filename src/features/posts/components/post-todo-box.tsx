import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/shared/components/ui/card'
import { PostList } from './post-list'
import { PostCreate } from './post-create'

export function PostTodoBox() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>📝 Posts</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <PostCreate />
        <PostList />
      </CardContent>
    </Card>
  )
}
