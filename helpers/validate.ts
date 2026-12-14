/** Says what is wrong with a value, or nothing when it is fine. */
export type Rule = (value: string) => string | undefined

export const isFilled: Rule = value => (value.trim() ? undefined : 'This is needed.')
export const isEmail: Rule = value =>
  /^\S+@\S+\.\S+$/.test(value) ? undefined : 'Enter an email address, such as ada@example.com.'

/** What is wrong with each value: `validate({ email: 'x' }, { email: isEmail })`. Empty when all are fine. */
export function validate<Name extends string>(
  values: Readonly<Record<Name, string>>,
  rules: Readonly<Partial<Record<Name, Rule>>>,
): Partial<Record<Name, string>> {
  const errors: Partial<Record<Name, string>> = {}
  for (const name in rules) {
    const error = rules[name]?.(values[name])
    if (error) errors[name] = error
  }
  return errors
}
