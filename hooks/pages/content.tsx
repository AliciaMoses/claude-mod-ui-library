import { Box, Button } from '../../builtins'
import { Example } from '../example'
import { Divider } from '../../atoms/content/divider'
import { Avatar } from '../../atoms/components/avatar'
import { Status } from '../../composites/components/status'
import { DataTable } from '../../composites/content/data-table'
import { DescriptionList } from '../../composites/content/description-list'
import { Heading } from '../../atoms/content/heading'
import { Kbd } from '../../atoms/content/kbd'
import { PageHeading } from '../../composites/content/page-heading'
import { SelectableTable } from '../../composites/content/selectable-table'
import { SortableTable } from '../../composites/content/sortable-table'
import { Table } from '../../composites/content/table'
import type { PageProps } from '../state'

const COLUMNS = [
  { label: 'File', width: 18 },
  { label: 'Lines', width: 10 },
]

const FILES = [
  ['badge.tsx', 14],
  ['tabs.tsx', 13],
  ['alert.tsx', 18],
  ['card.tsx', 15],
  ['dot.tsx', 10],
] as const

export function ContentPage({ state, set }: PageProps) {
  return (
    <Box flexDirection="column" gap={1}>
      <Example name="Divider">
        <Divider />
      </Example>
      <Example name="DescriptionList">
        <DescriptionList items={{ Branch: 'main', Author: 'Ada' }} />
      </Example>
      <Example name="Kbd">
        <Kbd>Esc</Kbd>
      </Example>
      <Example name="Heading">
        <Heading title="Profile" hint="Shown to others" />
      </Example>
      <Example name="Table, with components in its cells">
        <Table
          columns={[
            { label: '', width: 5 },
            { label: 'Name', width: 18 },
            { label: 'State', width: 12 },
          ]}
          rows={[
            [<Avatar name="Ada Lovelace" />, 'Ada Lovelace', <Status color="success">Online</Status>],
            [<Avatar name="Alan Turing" />, 'Alan Turing', <Status color="inactive">Away</Status>],
          ]}
        />
      </Example>
      <Example name="SortableTable">
        <SortableTable id="sortable" columns={COLUMNS} rows={FILES} sort={state.sort} onSort={sort => set({ sort })} />
      </Example>
      <Example name="SelectableTable">
        <SelectableTable
          id="pick"
          columns={COLUMNS}
          rows={FILES.map(cells => ({ id: cells[0], cells }))}
          value={state.selected}
          onChange={selected => set({ selected })}
        >
          <Button key="clear" label="Clear" onPress={() => set({ selected: [] })} />
        </SelectableTable>
      </Example>
      <Example name="DataTable">
        <DataTable
          id="data"
          columns={COLUMNS}
          rows={FILES}
          perPage={2}
          state={state.table}
          onChange={table => set({ table })}
        />
      </Example>
      <Example name="PageHeading">
        <PageHeading title="Library" hint="Small pieces">
          <Button key="heading" label="New" onPress={() => {}} />
        </PageHeading>
      </Example>
    </Box>
  )
}
