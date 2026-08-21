/** Teacher workbench — Client entry: mounts the overlay UI into shell.overlay. */

import React from 'react'
import type {} from '@deepseek-ai/dsh-client-runtime/client'
import type {} from '@deepseek-ai/dsh-client-ui-slots/client'
import { TAI_STYLES } from './styles'
import { App } from './app'

export const inject = ['slots']

export function apply(ctx: any): void {
  // Inject CSS styles
  if (typeof document !== 'undefined') {
    const tag = document.createElement('style')
    tag.dataset.plugin = 'tai-teacher-workbench'
    tag.textContent = TAI_STYLES
    document.head.appendChild(tag)
    ctx.effect(() => {
      // Remove styles on plugin unload
      return () => {
        const el = document.querySelector('style[data-plugin="tai-teacher-workbench"]')
        if (el) el.remove()
      }
    }, 'tai-teacher-workbench: styles')
  }

  // Register the overlay slot — App is the root React component
  ctx.slots.inject('shell.overlay', () => {
    return ctx.slots.register(
      { name: 'shell.overlay', id: 'tai-teacher-workbench' },
      App,
    )
  })
}