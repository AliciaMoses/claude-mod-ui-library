import { DescriptionList } from '../content/description-list'
import { Grid } from '../layout/grid'

export type SchemaTablesProps = { tables: Readonly<Record<string, Readonly<Record<string, string>>>> }

/** Database tables as Cards of columns and types: `<SchemaTables tables={{ users: { id: 'int', team: '→ teams.id' } }} />` */
export function SchemaTables({ tables }: SchemaTablesProps) {
  return (
    <Grid
      width={36}
      items={Object.entries(tables).map(([title, columns]) => ({
        title,
        content: <DescriptionList items={columns} />,
      }))}
    />
  )
}
