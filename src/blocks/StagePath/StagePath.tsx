'use client'

import { Tag } from '@holakirr/snow-ui'
import { CheckIcon } from '@phosphor-icons/react/dist/ssr/Check'
import {
  type ComponentProps,
  type KeyboardEvent,
  useEffect,
  useRef,
} from 'react'
import { cx } from '../../lib/class-names'

export type StageStep = {
  id: string
  label: string
  state: 'done' | 'current' | 'upcoming' | 'lost'
}

export type StagePathMessages = {
  done: string
  current: string
  lost: string
  /** Read after an upcoming step of a read-only path. */
  upcoming: string
  /** The accessible name of a step that moves the record there. */
  moveTo: (label: string) => string
}

export const defaultStagePathMessages: StagePathMessages = {
  done: 'done',
  current: 'current stage',
  lost: 'lost',
  upcoming: 'not yet',
  moveTo: (label) => `Move to ${label}`,
}

export type StagePathProps = Omit<ComponentProps<'nav'>, 'children'> & {
  /** The landmark's name, e.g. "Deal stage". */
  label: string
  steps: StageStep[]
  /** Makes every other step a button that moves the record there. */
  onStepSelect?: (id: string) => void
  /** The steps don't respond while a move is saved. */
  busy?: boolean
  messages?: Partial<StagePathMessages>
}

/**
 * Where a record is in its process: a row of arrow tags, the current one
 * highlighted (`aria-current="step"`), each step's state in words. With
 * `onStepSelect` it doubles as the stage control: every other step is a
 * button, and the row scrolls sideways on small screens with the current
 * step in view; read-only, the steps wrap. The arrows point along the
 * reading direction.
 */
export const StagePath = ({
  label,
  steps,
  onStepSelect,
  busy = false,
  messages,
  className,
  ...props
}: StagePathProps) => {
  const m = { ...defaultStagePathMessages, ...messages }
  const currentRef = useRef<HTMLLIElement>(null)
  const current = steps.find((step) => step.state === 'current')?.id

  useEffect(() => {
    if (!current) return
    const node = currentRef.current
    const scroller = node?.parentElement
    if (!node || !scroller || scroller.scrollWidth <= scroller.clientWidth) {
      return
    }
    node.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [current])

  return (
    <nav aria-label={label} className={cx('min-w-0', className)} {...props}>
      <ol
        // Read-only steps wrap: a sideways scroll needs something to focus
        // (axe scrollable-region-focusable). The stage control scrolls with
        // the current step in view; while it is busy, the list itself
        // takes the focus.
        tabIndex={onStepSelect && busy ? 0 : undefined}
        className={cx(
          'relative flex gap-1',
          onStepSelect ? 'scrollbar-snow overflow-x-auto pb-1' : 'flex-wrap',
        )}
      >
        {steps.map((step) => {
          const interactive =
            !!onStepSelect && step.state !== 'current' && !busy
          const state = step.state === 'current' ? 'active' : 'default'
          const hint =
            step.state === 'done'
              ? m.done
              : step.state === 'current'
                ? m.current
                : step.state === 'lost'
                  ? m.lost
                  : interactive
                    ? undefined
                    : m.upcoming
          const select = () => onStepSelect?.(step.id)
          return (
            <li
              key={step.id}
              ref={step.state === 'current' ? currentRef : undefined}
              aria-current={step.state === 'current' ? 'step' : undefined}
              className="shrink-0"
            >
              <Tag
                shape="arrow-end"
                state={
                  interactive
                    ? state
                    : step.state === 'current'
                      ? 'active'
                      : 'static'
                }
                label={step.label}
                startContent={
                  step.state === 'done' ? (
                    <CheckIcon aria-hidden="true" weight="bold" />
                  ) : undefined
                }
                className={cx(
                  'whitespace-nowrap',
                  interactive && 'focus-ring cursor-pointer',
                  !interactive && step.state === 'upcoming' && 'text-secondary',
                  step.state === 'lost' && 'text-red-text',
                )}
                {...(interactive
                  ? {
                      role: 'button',
                      tabIndex: 0,
                      'aria-label': `${m.moveTo(step.label)}${hint ? ` (${hint})` : ''}`,
                      onClick: select,
                      onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                          event.preventDefault()
                          select()
                        }
                      },
                    }
                  : {})}
              />
              {hint && !interactive ? (
                <span className="sr-only">, {hint}</span>
              ) : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
