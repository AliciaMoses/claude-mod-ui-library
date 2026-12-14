import { Example } from '../example'
import { Box, Text } from '../../builtins'
import { Grid } from '../../composites/layout/grid'

export function LayoutPage() {
  return (
    <Box flexDirection="column" gap={1}>
      <Example name="Grid">
        <Grid
          items={[
            { title: 'One', content: <Text>First card</Text> },
            { title: 'Two', content: <Text>Second card</Text> },
          ]}
        />
      </Example>
    </Box>
  )
}
