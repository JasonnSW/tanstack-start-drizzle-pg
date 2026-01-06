import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import * as repo from './repository'

export const getServerPosts = createServerFn().handler(async () => {
  return repo.findPosts()
})

export const createServerPost = createServerFn({ method: 'POST' })
  .inputValidator(z.string())
  .handler(async ({ data }) => {
    return repo.createPost(data)
  })

export const updateServerPost = createServerFn({ method: 'POST' })
  .inputValidator(
    z.object({
      id: z.string(),
      title: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    return repo.updatePost(data.id, data.title)
  })

export const deleteServerPost = createServerFn({ method: 'POST' })
  .inputValidator(z.string())
  .handler(async ({ data }) => {
    await repo.deletePost(data)
    return { success: true }
  })
