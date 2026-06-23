/**
 * specimens.ts — the lab's catalogue.
 *
 * Each specimen is a pre-made component paired with (a) the controls that expose
 * its variants and (b) a pure `toCode` that regenerates the boilerplate from the
 * current control state. The lab renders the live component and the emitted code
 * side by side, so what you tweak on the left is the snippet you copy on the
 * right — visual verification and export from one source of truth.
 */

import { markRaw, type Component } from 'vue'
import { Badge, Button, Switch, Text } from '@cargo/ui'

export type ControlValue = string | boolean
export type ControlState = Record<string, ControlValue>

export interface Control {
  readonly key: string
  readonly label: string
  readonly kind: 'select' | 'toggle'
  readonly options?: ReadonlyArray<string>
  readonly value: ControlValue
}

export interface Specimen {
  readonly id: string
  readonly title: string
  readonly blurb: string
  readonly component: Component
  readonly controls: ReadonlyArray<Control>
  readonly slot?: string
  /** Map live control state → component props. */
  readonly toProps: (state: ControlState) => Record<string, unknown>
  /** Map live control state → copy-paste boilerplate. */
  readonly toCode: (state: ControlState) => string
}

/** Render a prop map as JSX-ish Vue attributes, omitting defaults/false. */
function attrs(props: Record<string, unknown>): string {
  return Object.entries(props)
    .filter(([, v]) => v !== false && v !== undefined && v !== '')
    .map(([k, v]) => (v === true ? k : `${k}="${String(v)}"`))
    .join(' ')
}

export const SPECIMENS: ReadonlyArray<Specimen> = [
  {
    id: 'button',
    title: 'Button',
    blurb: 'CVA-driven intent × size matrix with focus-visible ring and motion.',
    component: markRaw(Button),
    slot: 'View project',
    controls: [
      { key: 'intent', label: 'Intent', kind: 'select', options: ['primary', 'ghost', 'outline', 'quiet', 'contrast'], value: 'primary' },
      { key: 'size', label: 'Size', kind: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
      { key: 'block', label: 'Full width', kind: 'toggle', value: false },
      { key: 'disabled', label: 'Disabled', kind: 'toggle', value: false },
    ],
    toProps: (s) => ({ intent: s.intent, size: s.size, block: s.block, disabled: s.disabled }),
    toCode: (s) =>
      `<script setup lang="ts">\nimport { Button } from '@cargo/ui'\n</script>\n\n<template>\n  <Button ${attrs({ intent: s.intent, size: s.size, block: s.block, disabled: s.disabled })}>\n    View project\n  </Button>\n</template>`,
  },
  {
    id: 'badge',
    title: 'Badge',
    blurb: 'Status pill mirroring the domain’s PublishStatus vocabulary.',
    component: markRaw(Badge),
    slot: 'published',
    controls: [
      { key: 'status', label: 'Status', kind: 'select', options: ['draft', 'scheduled', 'published', 'neutral', 'accent'], value: 'published' },
      { key: 'size', label: 'Size', kind: 'select', options: ['sm', 'md'], value: 'md' },
    ],
    toProps: (s) => ({ status: s.status, size: s.size }),
    toCode: (s) =>
      `<Badge ${attrs({ status: s.status, size: s.size })}>${String(s.status)}</Badge>`,
  },
  {
    id: 'text',
    title: 'Text',
    blurb: 'Polymorphic typography — semantics and art direction chosen separately.',
    component: markRaw(Text),
    slot: 'Form, restraint, light.',
    controls: [
      { key: 'variant', label: 'Variant', kind: 'select', options: ['display', 'heading', 'subhead', 'body', 'caps', 'quote'], value: 'heading' },
      { key: 'tone', label: 'Tone', kind: 'select', options: ['strong', 'base', 'muted', 'faint', 'accent'], value: 'base' },
      { key: 'balance', label: 'Balance', kind: 'toggle', value: true },
    ],
    toProps: (s) => ({ variant: s.variant, tone: s.tone, balance: s.balance }),
    toCode: (s) =>
      `<Text ${attrs({ variant: s.variant, tone: s.tone, balance: s.balance })}>\n  Form, restraint, light.\n</Text>`,
  },
  {
    id: 'switch',
    title: 'Switch',
    blurb: 'Accessible toggle on a real checkbox; the dev overlay’s staple widget.',
    component: markRaw(Switch),
    controls: [
      { key: 'label', label: 'Label', kind: 'select', options: ['Reduced motion', 'Autoplay', 'Grid'], value: 'Reduced motion' },
      { key: 'disabled', label: 'Disabled', kind: 'toggle', value: false },
    ],
    toProps: (s) => ({ label: s.label, disabled: s.disabled }),
    toCode: (s) =>
      `<Switch v-model="on" ${attrs({ label: s.label, disabled: s.disabled })} />`,
  },
]

/** Build the initial mutable state for a specimen from its control defaults. */
export function initialState(specimen: Specimen): ControlState {
  return Object.fromEntries(specimen.controls.map((c) => [c.key, c.value]))
}
