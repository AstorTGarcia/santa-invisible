'use client'

import { useRouter } from 'next/navigation'
import { ParticipantForm } from '@/components/participant-form'
import { request } from '@/lib/api-client'

export function CreateRoom() {
  const router = useRouter()

  return (
    <ParticipantForm
      submitLabel="Crear sala"
      note="Máximo 3 salas creadas por conexión. Cuando alguna se borre podrás crear otra."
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
