import { Predicate } from "effect"

export type StylesApi = {
  readonly file: string
  readonly parts: ReadonlyArray<string>
  readonly dataAttributes: ReadonlyArray<string>
  readonly vars: ReadonlyArray<{ readonly group: string; readonly names: ReadonlyArray<string> }>
}

type PartType = { readonly component: string; readonly file: string; readonly parts: ReadonlyArray<string> | string }

const unique = (values: ReadonlyArray<string>): ReadonlyArray<string> => [...new Set(values)]

export const partTypesOf = (file: string, source: string): ReadonlyArray<PartType> =>
  [...source.matchAll(/^export type (\w+)Part = ([^\n]+)$/gm)].map((found) => {
    const body = found[2] ?? ""
    const literals = [...body.matchAll(/"(\w+)"/g)].map((part) => part[1] ?? "")

    return { component: found[1] ?? "", file, parts: literals.length > 0 ? literals : body.replace(/Part$/, "") }
  })

export const dataAttributesOf = (source: string): ReadonlyArray<string> =>
  unique([...source.matchAll(/DataAttribute\("([\w-]+)"/g)].map((found) => `data-${found[1] ?? ""}`)).toSorted()

export const varsOf = (source: string): StylesApi["vars"] =>
  [...source.matchAll(/export const (\w+) = stylex\.defineVars\(\{([\s\S]*?)\n\}\)/g)].map((found) => ({
    group: found[1] ?? "",
    names: [...(found[2] ?? "").matchAll(/^\s+\[?(?:`)?([\w$-]+)/gm)].map((name) => name[1] ?? "")
  }))

const partsFor = (type: PartType, types: ReadonlyArray<PartType>): ReadonlyArray<string> => {
  if (!Predicate.isString(type.parts)) return type.parts
  const alias = types.find((other) => other.component === type.parts)

  return alias === undefined ? [] : partsFor(alias, types)
}

const filesFor = (type: PartType, types: ReadonlyArray<PartType>): ReadonlyArray<string> => {
  if (!Predicate.isString(type.parts)) return [type.file]
  const alias = types.find((other) => other.component === type.parts)

  return alias === undefined ? [type.file] : [type.file, ...filesFor(alias, types)]
}

export const stylesApiOf = (
  types: ReadonlyArray<PartType>,
  sources: Readonly<Record<string, string>>,
  stylex: Readonly<Record<string, string>>
): Readonly<Record<string, StylesApi>> =>
  Object.fromEntries(
    types.map((type) => [
      type.component,
      {
        file: type.file,
        parts: partsFor(type, types),
        dataAttributes: dataAttributesOf(
          filesFor(type, types)
            .map((file) => sources[file] ?? "")
            .join("\n")
        ),
        vars: varsOf(stylex[type.file] ?? "")
      }
    ])
  )
