/**
 * useCommands.ts — the command registry behind ⌘K.
 *
 * Everything the studio can do, declared as data: navigation, theme, the
 * hot-swappable animation engine, the dev overlay, project jumps. The palette
 * renders and dispatches this list; adding a capability to the app is adding an
 * entry here, not wiring a new menu. This is "where you access everything".
 */

import { type Command, useMotion } from '@cargo/ui'
import type { MotionEngine } from '@cargo/motion'

export function useCommands(): ComputedRef<ReadonlyArray<Command>> {
  const router = useRouter()
  const { projects, setTheme, site } = useStudio()
  const { use: useEngine, engine } = useMotion()
  const { toggleDev } = useUiState()

  return computed<ReadonlyArray<Command>>(() => {
    const go = (path: string): Command['run'] => () => { void router.push(path) }

    const navigation: Command[] = [
      { id: 'nav-home', title: 'Go to Gallery', group: 'Navigate', icon: '⌂', hint: 'g h', run: go('/') },
      { id: 'nav-editor', title: 'Open Editor', group: 'Navigate', icon: '✎', hint: 'g e', run: go('/editor') },
      { id: 'nav-lab', title: 'Open Component Lab', group: 'Navigate', icon: '◧', hint: 'g l', run: go('/lab') },
    ]

    const themes: Command[] = (['noir', 'bone'] as const).map((name) => ({
      id: `theme-${name}`,
      title: `Theme — ${name === 'noir' ? 'Noir (dark)' : 'Bone (light)'}`,
      group: 'Appearance',
      icon: name === 'noir' ? '●' : '○',
      keywords: 'dark light color palette',
      run: () => setTheme(name),
    }))

    const engines: Command[] = (['native', 'gsap', 'auto-animate'] as MotionEngine[]).map((name) => ({
      id: `engine-${name}`,
      title: `Animation Engine — ${name}${engine.value === name ? '  ✓' : ''}`,
      group: 'Motion',
      icon: '⟳',
      keywords: 'animation gsap autoanimate native swap',
      run: () => { void useEngine(name) },
    }))

    const tools: Command[] = [
      { id: 'tool-dev', title: 'Toggle Dev Inspector', group: 'Tools', icon: '◇', hint: 'mod+shift+d', keywords: 'imgui debug panel', run: toggleDev },
    ]

    const projectJumps: Command[] = projects.value.map((p) => ({
      id: `proj-${p.id}`,
      title: p.title,
      group: 'Projects',
      icon: '↗',
      keywords: `${p.tags.join(' ')} ${p.year} ${p.status}`,
      run: go(`/projects/${p.slug}`),
    }))

    // `site` is touched so the registry recomputes if the site identity changes.
    void site.value.id
    return [...navigation, ...themes, ...engines, ...tools, ...projectJumps]
  })
}
