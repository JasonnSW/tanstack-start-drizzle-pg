import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import type { Post } from '../types'
import { Pencil, Trash2, Check, Loader2 } from 'lucide-react'
import { useDeletePost, useUpdatePost } from '../queries'
import { cn } from '@/shared/lib/utils'

export function PostItem({ post }: { post: Post }) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(post.title)

  const { mutate: update, isPending: updating } = useUpdatePost()
  const { mutate: remove, isPending: deleting } = useDeletePost()

  const isBusy = updating || deleting

  function onSave() {
    if (!title.trim()) return
    update({ id: post.id, title }, { onSuccess: () => setEditing(false) })
  }

  return (
    <li
      className={cn(
        'flex items-center gap-2 rounded-md border p-2 transition-opacity',
        isBusy && 'opacity-60',
      )}
    >
      {editing ? (
        <>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1"
            disabled={updating}
          />

          <Button size="icon" onClick={onSave} disabled={updating}>
            {updating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
          </Button>
        </>
      ) : (
        <>
          <span className="flex-1">{post.title}</span>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setEditing(true)}
            disabled={isBusy}
          >
            <Pencil className="w-4 h-4" />
          </Button>

          <Button
            size="icon"
            variant="ghost"
            onClick={() => remove(post.id)}
            disabled={deleting}
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 animate-spin text-red-500" />
            ) : (
              <Trash2 className="w-4 h-4 text-red-500" />
            )}
          </Button>
        </>
      )}
    </li>
  )
}
