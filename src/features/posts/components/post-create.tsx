import { useState } from 'react'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { useCreatePost } from '../queries'
import { cn } from '@/shared/lib/utils'
import { Loader2 } from 'lucide-react'

export function PostCreate() {
  const [title, setTitle] = useState('')
  const { mutate: create, isPending } = useCreatePost()

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return

    create(title, {
      onSuccess: () => setTitle(''),
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex gap-2">
      <Input
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isPending}
        className={cn('max-w-sm transition-opacity', isPending && 'opacity-60')}
      />

      <Button type="submit" disabled={isPending} className="min-w-[72px]">
        {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Add'}
      </Button>
    </form>
  )
}
