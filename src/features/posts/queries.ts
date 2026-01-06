import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useServerFn } from '@tanstack/react-start'
import type { Post } from './types'
import {
  getServerPosts,
  createServerPost,
  updateServerPost,
  deleteServerPost,
} from './servers'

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

export function useUpdatePost() {
  const qc = useQueryClient()
  const updatePost = useServerFn(updateServerPost)

  return useMutation<Post, Error, { id: string; title: string }>({
    mutationFn: (payload) => updatePost({ data: payload }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function useDeletePost() {
  const qc = useQueryClient()
  const deletePost = useServerFn(deleteServerPost)

  return useMutation<{ success: boolean }, Error, string>({
    mutationFn: (id) => deletePost({ data: id }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}
