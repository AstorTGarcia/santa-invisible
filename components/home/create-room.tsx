'use client'

import { useRouter } from 'next/navigation'
import { ParticipantForm } from '@/components/participant-form'
import { request } from '@/lib/api-client'

export function CreateRoom() {
  const router = useRouter()

  return (
    <ParticipantForm
      submitLabel="Crear sala"
      onSubmit={async (values) => {
        const { code } = await request<{ code: string }>('/api/rooms', {
          method: 'POST',
          body: JSON.stringify(values),
        })
        router.push(`/sala/${code}`)
      }}
    />
  )
}
