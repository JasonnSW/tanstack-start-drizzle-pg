import { db } from '@/shared/db/client'
import { posts } from '@/shared/db/schema'
import type { Post } from './types'
import { eq } from 'drizzle-orm'

export function findPosts(): Promise<Post[]> {
  return db.select().from(posts)
}

export async function createPost(title: string): Promise<Post> {
  const [post] = await db.insert(posts).values({ title }).returning()
  return post
}

export async function updatePost(id: string, title: string): Promise<Post> {
  const [post] = await db
    .update(posts)
    .set({ title })
    .where(eq(posts.id, id))
    .returning()
  return post
}

export async function deletePost(id: string): Promise<void> {
  await db.delete(posts).where(eq(posts.id, id))
}
