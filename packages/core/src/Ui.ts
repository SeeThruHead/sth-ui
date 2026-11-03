import { Box } from "./components/Box/Box.ts"
import type { BoxConfig } from "./components/Box/Box.ts"
import { Button } from "./components/Button/Button.ts"
import type { ButtonConfig } from "./components/Button/Button.ts"
import { Loader } from "./components/Loader/Loader.ts"
import type { LoaderConfig } from "./components/Loader/Loader.ts"
import { ThemeProvider } from "./components/ThemeProvider/ThemeProvider.ts"
import { UnstyledButton } from "./components/UnstyledButton/UnstyledButton.ts"
import type { UnstyledButtonConfig } from "./components/UnstyledButton/UnstyledButton.ts"

export type Components = {
  readonly Box?: BoxConfig
  readonly Button?: ButtonConfig
  readonly Loader?: LoaderConfig
  readonly UnstyledButton?: UnstyledButtonConfig
}

export type UiConfig = { readonly components?: Components }

export const createUi = (config: UiConfig = {}) => {
  const components = config.components ?? {}

  return {
    ThemeProvider,
    Box: Box(components),
    Button: Button(components),
    Loader: Loader(components),
    UnstyledButton: UnstyledButton(components)
  }
}

export type Ui = ReturnType<typeof createUi>

export const ui = createUi()
