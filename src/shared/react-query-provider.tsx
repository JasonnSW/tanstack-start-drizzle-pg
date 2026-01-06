'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { ReactNode, useState } from 'react'
import { createQueryClient } from './react-query-client'

console.log('QUERY PROVIDER MOUNTED')

export function QueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(() => createQueryClient())

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
