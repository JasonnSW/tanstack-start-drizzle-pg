import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useServerFn } from '@tanstack/react-start'
import type { Post } from './types'
import { getServerPosts, createServerPost } from './servers'

export function usePosts() {
  const getPosts = useServerFn(getServerPosts)

  return useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: () => getPosts(),
  })
}

export function useCreatePost() {
  const qc = useQueryClient()
  const createPost = useServerFn(createServerPost)

  return useMutation<Post, Error, string>({
    mutationFn: (title) => createPost({ data: title }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}
