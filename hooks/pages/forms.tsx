import { Box, Button, Input, Select, Text } from '../../builtins'
import { Example } from '../example'
import { Alert } from '../../atoms/components/alert'
import { Checkbox } from '../../atoms/forms/checkbox'
import { CheckboxGroup } from '../../composites/forms/checkbox-group'
import { ChipInput } from '../../composites/forms/chip-input'
import { Combobox } from '../../composites/forms/combobox'
import { Datepicker } from '../../composites/forms/datepicker'
import { Field } from '../../atoms/forms/field'
import { Form } from '../../composites/forms/form'
import { FormSection } from '../../composites/forms/form-section'
import { InputGroup } from '../../atoms/forms/input-group'
import { NumberStepper } from '../../atoms/forms/number-stepper'
import { RadioGroup } from '../../composites/forms/radio-group'
import { Range } from '../../atoms/forms/range'
import { Rating } from '../../atoms/forms/rating'
import { SelectField } from '../../composites/forms/select-field'
import { Switch } from '../../atoms/forms/switch'
import { SwitchField } from '../../composites/forms/switch-field'
import { TextField } from '../../composites/forms/text-field'
import { isEmail, isFilled, validate } from '../../helpers/validate'
import { options } from '../state'
import type { PageProps } from '../state'

export function FormsPage({ state, set }: PageProps) {
  const { form, isSubmitted } = state
  const errors = validate(form, { name: isFilled, email: isEmail })
  const shown = isSubmitted ? errors : {}
  const isSaved = isSubmitted && Object.keys(errors).length === 0
  const change = (next: Partial<typeof form>) => set({ form: { ...form, ...next } })
  return (
    <Box flexDirection="column" gap={1}>
      <Example name="Form, made of the fields below">
        <Form
          id="form"
          title="New project"
          problems={Object.entries(shown).map(([name, error]) => `${name}: ${error}`)}
          submitLabel="Create"
          onSubmit={() => set({ isSubmitted: true })}
          onCancel={() => set({ isSubmitted: false, form: { name: '', email: '', plan: 'Free', about: '' } })}
        >
          <FormSection title="About you">
            <TextField
              id="form-name"
              label="Name"
              placeholder="Ada Lovelace"
              value={form.name}
              error={shown.name}
              onChange={name => change({ name })}
            />
            <TextField
              id="form-email"
              label="Email"
              placeholder="ada@example.com"
              value={form.email}
              error={shown.email}
              onChange={email => change({ email })}
            />
          </FormSection>
          <FormSection title="Project">
            <SelectField
              id="form-plan"
              label="Plan"
              options={options('Free', 'Team')}
              value={form.plan}
              onChange={plan => change({ plan })}
            />
            <TextField
              id="form-about"
              label="About"
              placeholder="What is it for?"
              rows={3}
              value={form.about}
              onChange={about => change({ about })}
            />
            <Field label="Include">
              <CheckboxGroup
                id="extras"
                options={options('Tests', 'Docs')}
                value={state.extras}
                onChange={extras => set({ extras })}
              />
            </Field>
            <SwitchField
              id="public"
              label="Public"
              hint="Anyone can see it"
              isOn={state.isPublic}
              onChange={isPublic => set({ isPublic })}
            />
          </FormSection>
        </Form>
        {isSaved && <Alert icon="✓" color="success" title={`Created for ${form.name}`} />}
      </Example>
      <Example name="Field">
        <Field label="Name" hint={state.name ? `Saved as ${state.name}` : 'Press Enter to save'}>
          <Input key="name" placeholder="Type a name" value={state.name} onSubmit={name => set({ name })} />
        </Field>
      </Example>
      <Example name="Select">
        <Select
          key="branch"
          options={options('main', 'dev')}
          value={state.choice}
          onSelect={choice => set({ choice })}
        />
      </Example>
      <Example name="Checkbox">
        <Checkbox id="wrap" label="Wrap lines" isOn={state.isChecked} onChange={isChecked => set({ isChecked })} />
      </Example>
      <Example name="Switch">
        <Switch id="toggle" isOn={state.isOn} onChange={isOn => set({ isOn })} />
      </Example>
      <Example name="RadioGroup">
        <RadioGroup
          id="size"
          options={options('Small', 'Large')}
          value={state.radio}
          onChange={radio => set({ radio })}
        />
      </Example>
      <Example name="Range">
        <Range id="volume" value={state.slider} onChange={slider => set({ slider })} />
      </Example>
      <Example name="NumberStepper">
        <NumberStepper id="count" value={state.count} max={10} onChange={count => set({ count })} />
      </Example>
      <Example name="ChipInput">
        <ChipInput id="tags" value={state.tags} onChange={tags => set({ tags })} />
      </Example>
      <Example name="Combobox">
        <Combobox
          id="combo"
          options={options('main', 'develop', 'release')}
          query={state.query}
          value={state.picked}
          onQuery={query => set({ query })}
          onChange={picked => set({ picked })}
        />
      </Example>
      <Example name="InputGroup">
        <InputGroup
          before={<Text dimColor>https://</Text>}
          after={<Button key="site-go" label="Go" onPress={() => {}} />}
        >
          <Input key="site" placeholder="example.com" value={state.site} onSubmit={site => set({ site })} />
        </InputGroup>
      </Example>
      <Example name="Datepicker">
        <Field label="Due">
          <Datepicker
            id="due"
            month={state.month}
            value={state.day}
            isOpen={state.open === 'due'}
            onToggle={() => set({ open: state.open === 'due' ? '' : 'due' })}
            onMonth={month => set({ month })}
            onChange={day => set({ day, open: '' })}
          />
        </Field>
      </Example>
      <Example name="Rating">
        <Rating id="stars" value={state.stars} onChange={stars => set({ stars })} />
      </Example>
    </Box>
  )
}
