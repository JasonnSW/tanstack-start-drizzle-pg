'use client'

import { Button } from '@/shared/components/ui/button'
import { usePosts, useCreatePost } from '../queries'

export function PostList() {
  const { data } = usePosts()
  const { mutate: create } = useCreatePost()

  return (
    <div>
      <Button onClick={() => create('Hello')}>Add Post</Button>

      <ul>
        {data?.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  )
}
