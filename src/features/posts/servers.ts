import { createServerFn } from '@tanstack/react-start'
import { db } from '@/shared/db/client'
import { posts } from '@/shared/db/schema'
import type { Post } from './types'
import { z } from 'zod'

export const getServerPosts = createServerFn().handler(
  async (): Promise<Post[]> => {
    return db.select().from(posts)
  },
)

export const createServerPost = createServerFn({ method: 'POST' })
  .inputValidator(z.string())
  .handler(async ({ data }): Promise<Post> => {
    const [post] = await db.insert(posts).values({ title: data }).returning()
    return post
  })
