import { Box, Button } from '../../builtins'

export type RatingProps = { id: string; value: number; max?: number; onChange: (value: number) => void }

/** Stars from 1 to `max`; press one to rate: `<Rating id="stars" value={4} onChange={setStars} />` */
export function Rating({ id, value, max = 5, onChange }: RatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i + 1)
  return (
    <Box flexDirection="row">
      {stars.map(star => (
        <Button key={`${id}-${star}`} plain label={star <= value ? '★' : '☆'} onPress={() => onChange(star)} />
      ))}
    </Box>
  )
}
