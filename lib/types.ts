export type PublicParticipant = {
  id: string
  name: string
  wishlistUrl: string
  isCreator: boolean
}

export type RoomState = {
  code: string
  status: 'open' | 'started'
  minParticipants: number
  maxParticipants: number
  participants: PublicParticipant[]
  me: { id: string; name: string; isCreator: boolean } | null
  assignment: { name: string; wishlistUrl: string } | null
}
