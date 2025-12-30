import type { Meta, StoryFn } from "@storybook/react"
import type {InputProps} from "./Input"
import { Input } from "./Input"

export default {
    title: "Components/Input",
    component: Input,
    argTypes: { onChange: { action: "changed" } },
} as Meta

const Template: StoryFn<InputProps> = (args) => <Input {...args} />

export const Text = Template.bind({})
Text.args = { type: "text", placeholder: "Text input" }

export const Password = Template.bind({})
Password.args = { type: "password", placeholder: "Password input" }

export const PasswordClearable = Template.bind({})
PasswordClearable.args = { type: "password", clearable: true, placeholder: "Password with clear" }

export const Number = Template.bind({})
Number.args = { type: "number", placeholder: "Number input" }

export const TextClearable = Template.bind({})
TextClearable.args = { type: "text", clearable: true, placeholder: "Text clearable" }