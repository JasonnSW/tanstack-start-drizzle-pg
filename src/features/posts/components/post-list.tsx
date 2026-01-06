import { usePosts } from '../queries'
import { PostItem } from './post-item'

export function PostList() {
  const { data, isLoading } = usePosts()

  if (isLoading)
    return <p className="text-sm text-muted-foreground">Loading...</p>

  return (
    <ul className="space-y-2">
      {data?.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </ul>
  )
}
