import { Box, Button, Progress, Text } from '../../builtins'
import { Example } from '../example'
import { Accordion } from '../../composites/components/accordion'
import { Alert } from '../../atoms/components/alert'
import { Avatar } from '../../atoms/components/avatar'
import { AvatarStack } from '../../composites/components/avatar-stack'
import { Badge } from '../../atoms/components/badge'
import { Banner } from '../../composites/components/banner'
import { Breadcrumb } from '../../composites/components/breadcrumb'
import { ButtonGroup } from '../../atoms/components/button-group'
import { Card } from '../../atoms/components/card'
import { Chip } from '../../atoms/components/chip'
import { CloseButton } from '../../atoms/components/close-button'
import { Collapse } from '../../composites/components/collapse'
import { CollapseButton } from '../../atoms/components/collapse-button'
import { CommandPalette } from '../../composites/components/command-palette'
import { Dialog } from '../../composites/components/dialog'
import { Dot } from '../../atoms/components/dot'
import { Drawer } from '../../composites/components/drawer'
import { EmptyState } from '../../composites/components/empty-state'
import { Feed } from '../../composites/components/feed'
import { ListGroup } from '../../composites/components/list-group'
import { ListGroupItem } from '../../atoms/components/list-group-item'
import { MediaObject } from '../../composites/components/media-object'
import { Menu } from '../../composites/components/menu'
import { MenuButton } from '../../composites/components/menu-button'
import { MenuOnHover } from '../../composites/components/menu-on-hover'
import { Nav } from '../../composites/components/nav'
import { Navbar } from '../../composites/components/navbar'
import { Pagination } from '../../atoms/components/pagination'
import { Placeholder } from '../../atoms/components/placeholder'
import { Popover } from '../../composites/components/popover'
import { StatTile } from '../../atoms/components/stat-tile'
import { Status } from '../../composites/components/status'
import { Stepper } from '../../composites/components/stepper'
import { Tabs } from '../../composites/components/tabs'
import { Toast } from '../../composites/components/toast'
import { TodoList } from '../../composites/components/todo-list'
import { Tooltip } from '../../atoms/components/tooltip'
import { options } from '../state'
import type { PageProps } from '../state'

export function ComponentsPage({ state, set }: PageProps) {
  const show = (name: string) => () => set({ open: state.open === name ? '' : name })
  const close = () => set({ open: '' })
  return (
    <Box flexDirection="column" gap={1}>
      <Example name="Accordion">
        <Accordion
          id="faq"
          sections={[
            { id: 'atom', title: 'What is an atom?', content: <Text>One small unit, such as a Tab.</Text> },
            {
              id: 'composite',
              title: 'What is a composite?',
              content: <Text>Several units together, such as Tabs.</Text>,
            },
          ]}
          open={state.sections}
          onToggle={section => set({ sections: state.sections.includes(section) ? [] : [section] })}
        />
      </Example>
      <Example name="Alert">
        <Alert icon="✕" color="error" title="Build failed">
          <Text>Two files have errors.</Text>
        </Alert>
      </Example>
      <Example name="Avatar">
        <Avatar name="Ada Lovelace" />
      </Example>
      <Example name="AvatarStack">
        <AvatarStack names={['Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'Edsger Dijkstra']} />
      </Example>
      <Example name="Badge">
        <Box flexDirection="row" gap={1}>
          <Badge color="inverseText" fill="success">
            passed
          </Badge>
          <Badge color="inverseText" fill="error">
            failed
          </Badge>
        </Box>
      </Example>
      <Example name="Banner">
        <Banner id="news" text="A new version is ready" onClose={() => {}}>
          <Button key="update" label="Update" onPress={() => {}} />
        </Banner>
      </Example>
      <Example name="Breadcrumb">
        <Breadcrumb id="path" path={state.path} onSelect={level => set({ path: state.path.slice(0, level + 1) })} />
      </Example>
      <Example name="Button">
        <Box flexDirection="row" gap={1}>
          <Button key="plain" label="Cancel" onPress={() => {}} />
          <Button key="primary" label="Save" variant="primary" onPress={() => {}} />
        </Box>
      </Example>
      <Example name="ButtonGroup">
        <ButtonGroup
          id="view"
          options={options('List', 'Grid')}
          value={state.segment}
          onChange={segment => set({ segment })}
        />
      </Example>
      <Example name="Card">
        <Card title="A card">
          <Text>Holds anything.</Text>
        </Card>
      </Example>
      <Example name="Chip">
        <Chip id="chip" label="ui" onRemove={() => {}} />
      </Example>
      <Example name="CloseButton">
        <CloseButton id="close" onPress={() => {}} />
      </Example>
      <Example name="Collapse">
        <Collapse id="more" title="More" isOpen={state.isMore} onToggle={() => set({ isMore: !state.isMore })}>
          <Text>Hidden until opened.</Text>
        </Collapse>
      </Example>
      <Example name="CollapseButton">
        <CollapseButton
          id="fold"
          label="Details"
          isOpen={state.isMore}
          onToggle={() => set({ isMore: !state.isMore })}
        />
      </Example>
      <Example name="CommandPalette">
        <CommandPalette
          id="palette"
          options={options('Run tests', 'Open file', 'Show diff')}
          query={state.command}
          onQuery={command => set({ command })}
          onSelect={ran => set({ ran, command: '' })}
        />
        <Text dimColor>{`You ran ${state.ran}.`}</Text>
      </Example>
      <Example name="Dialog and Drawer">
        <Box flexDirection="column" height={12}>
          <Box flexDirection="row" gap={1}>
            <Button key="open-modal" label="Open the dialog" onPress={show('modal')} />
            <Button key="open-slide" label="Open the drawer" onPress={show('slide')} />
          </Box>
          {state.open === 'modal' && (
            <Dialog
              title="Delete this file?"
              actions={<Button key="delete" label="Delete" variant="primary" onPress={close} />}
            >
              <Text>You can't undo this.</Text>
            </Dialog>
          )}
          {state.open === 'slide' && (
            <Drawer id="slide" title="Details" onClose={close}>
              <Text>Over the right side.</Text>
            </Drawer>
          )}
        </Box>
      </Example>
      <Example name="Dot">
        <Dot color="success" />
      </Example>
      <Example name="EmptyState">
        <EmptyState title="No files yet" hint="Add one to start">
          <Button key="add" label="Add a file" onPress={() => {}} />
        </EmptyState>
      </Example>
      <Example name="Feed">
        <Feed
          events={[
            { text: 'Tests passed', when: '2m ago', color: 'success' },
            { text: 'Branch created', when: '1h ago', color: 'suggestion' },
          ]}
        />
      </Example>
      <Example name="ListGroup">
        <ListGroup
          id="list"
          options={options('Inbox', 'Archive')}
          value={state.place}
          onSelect={place => set({ place })}
        />
      </Example>
      <Example name="ListGroupItem">
        <ListGroupItem id="item" label="Inbox" onPress={() => {}}>
          <Badge color="inverseText" fill="claude">
            4
          </Badge>
        </ListGroupItem>
      </Example>
      <Example name="MediaObject">
        <MediaObject name="Ada Lovelace">
          <Text>Wrote the first program.</Text>
        </MediaObject>
      </Example>
      <Example name="Menu">
        <Menu id="menu" options={options('Copy', 'Paste')} onSelect={ran => set({ ran })} />
      </Example>
      <Example name="MenuButton">
        <MenuButton
          id="file"
          label="File"
          options={options('Open', 'Save')}
          isOpen={state.open === 'file'}
          onToggle={show('file')}
          onSelect={ran => set({ ran, open: '' })}
        />
        <Text dimColor>{`You chose ${state.ran}.`}</Text>
      </Example>
      <Example name="MenuOnHover">
        <MenuOnHover id="hover" label="Point at me" options={options('One', 'Two')} onSelect={ran => set({ ran })} />
      </Example>
      <Example name="Nav">
        <Nav
          id="nav"
          options={[
            { value: 'Inbox', label: 'Inbox', count: 4 },
            { value: 'Archive', label: 'Archive' },
          ]}
          value={state.place}
          onChange={place => set({ place })}
        />
      </Example>
      <Example name="Navbar">
        <Navbar
          id="bar"
          brand="My app"
          options={options('Inbox', 'Archive')}
          value={state.place}
          onChange={place => set({ place })}
        >
          <Button key="bar-new" label="New" onPress={() => {}} />
        </Navbar>
      </Example>
      <Example name="Pagination">
        <Pagination id="results" page={state.results} pageCount={9} onChange={results => set({ results })} />
      </Example>
      <Example name="Placeholder">
        <Placeholder width={20} />
      </Example>
      <Example name="Popover">
        <Popover id="about" label="About" isOpen={state.open === 'about'} onToggle={show('about')}>
          <Text>A small panel of anything.</Text>
        </Popover>
      </Example>
      <Example name="Progress">
        <Progress label="Upload" value={0.6} />
      </Example>
      <Example name="Progress with no value, for a spinner">
        <Progress label="Loading" />
      </Example>
      <Example name="StatTile">
        <Box flexDirection="row" gap={3}>
          <StatTile label="Passed" value={42} color="success" />
          <StatTile label="Failed" value={2} color="error" />
        </Box>
      </Example>
      <Example name="Status">
        <Status color="success">Online</Status>
      </Example>
      <Example name="Stepper">
        <Stepper steps={['Plan', 'Build', 'Ship']} current={1} />
      </Example>
      <Example name="Tabs">
        <Tabs id="tabs" options={options('Files', 'Tests')} value={state.tab} onChange={tab => set({ tab })} />
      </Example>
      <Example name="Toast">
        <Toast id="saved" icon="✓" title="Saved" color="success" onClose={() => {}}>
          <Text>Your file is safe.</Text>
        </Toast>
      </Example>
      <Example name="TodoList">
        <TodoList id="todo" todos={state.todos} onChange={todos => set({ todos })} />
      </Example>
      <Example name="Tooltip">
        <Tooltip id="tip" text="Here is the tooltip">
          <Text underline>Point at me too</Text>
        </Tooltip>
      </Example>
    </Box>
  )
}
