import {
  Alert,
  AlertDescription,
  AlertTitle,
  Progress,
  Typography,
} from '@holakirr/snow-ui'
import { WarningIcon } from '@phosphor-icons/react/dist/ssr/Warning'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { cx } from '../../lib/class-names'

export type Meter = {
  id: string
  /** Plural and lower-case friendly: "API requests", "seats". */
  label: string
  used: number
  /** `null`: unlimited (usage only, no bar). */
  limit: number | null
  /** Formats `used` and `limit` ("812K", "42 GB"). */
  format?: (value: number) => string
  /** The share that triggers the warning. @default 0.8 */
  warnAt?: number
  /** A note at the end of the row ("Resets Jul 1"). */
  note?: ReactNode
}

export type UsageMetersMessages = {
  /** The amounts ("812K of 1M"). */
  of: (used: string, limit: string) => string
  unlimited: (used: string) => string
  /** The bar's spoken value. */
  valueText: (
    label: string,
    used: string,
    limit: string,
    percent: string,
  ) => string
  nearLimit: (percent: string) => string
  overTitle: (labels: string) => string
  overDescription: string
}

export const defaultUsageMetersMessages: UsageMetersMessages = {
  of: (used, limit) => `${used} of ${limit}`,
  unlimited: (used) => `${used} · unlimited`,
  valueText: (label, used, limit, percent) =>
    `${used} of ${limit} ${label}, ${percent}`,
  nearLimit: (percent) => `${percent} used`,
  overTitle: (labels) => `You’re over the limit for ${labels}`,
  overDescription: 'Upgrade your plan to keep everything working.',
}

export type UsageMetersProps = Omit<ComponentProps<'section'>, 'title'> & {
  title: string
  /** The billing period ("Jun 1 – 30"), next to the title. */
  period?: string
  meters: Meter[]
  /** At the end of the title row, or of the inline meter ("Add seats"). */
  action?: ReactNode
  /** In the over-the-limit alert ("Upgrade"). */
  overLimitAction?: ReactNode
  /** `inline`: one meter in a row, without a heading. @default 'list' */
  layout?: 'list' | 'inline'
  headingLevel?: 2 | 3 | 4
  locale?: string
  messages?: Partial<UsageMetersMessages>
}

/**
 * Usage against the plan's limits: one bar per meter with the amounts in
 * text, a warning icon and text from `warnAt`, and an alert once a meter
 * is over its limit. Unlimited meters show usage only.
 */
export const UsageMeters = ({
  title,
  period,
  meters,
  action,
  overLimitAction,
  layout = 'list',
  headingLevel = 2,
  locale,
  messages,
  className,
  ...props
}: UsageMetersProps) => {
  const m = { ...defaultUsageMetersMessages, ...messages }
  const id = useId()
  const Heading = `h${headingLevel}` as const
  const percent = (value: number) =>
    new Intl.NumberFormat(locale, {
      style: 'percent',
      maximumFractionDigits: 0,
    }).format(value)
  const fallback = (value: number) =>
    new Intl.NumberFormat(locale, { notation: 'compact' }).format(value)
  const over = meters.filter(
    (meter) => meter.limit !== null && meter.used > meter.limit,
  )

  const rows = meters.map((meter) => {
    const format = meter.format ?? fallback
    const used = format(meter.used)
    if (meter.limit === null) {
      return (
        <li key={meter.id} className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <Typography size={14} semibold>
              {meter.label}
            </Typography>
            <Typography size={14} className="tabular-nums">
              {m.unlimited(used)}
            </Typography>
          </div>
          {meter.note ? (
            <Typography size={12} className="text-secondary">
              {meter.note}
            </Typography>
          ) : null}
        </li>
      )
    }
    const limit = format(meter.limit)
    const share = meter.limit > 0 ? meter.used / meter.limit : Number(meter.used > 0)
    const warn = share >= (meter.warnAt ?? 0.8)
    const labelId = `${id}-${meter.id}`
    return (
      <li key={meter.id} className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <Typography size={14} semibold id={labelId}>
            {meter.label}
          </Typography>
          <span className="flex items-center gap-2">
            {warn ? (
              <>
                <WarningIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-black"
                />
                <Typography size={12} className="text-secondary">
                  {m.nearLimit(percent(share))}
                </Typography>
              </>
            ) : null}
            <Typography size={14} className="tabular-nums">
              {m.of(used, limit)}
            </Typography>
          </span>
        </div>
        <Progress
          aria-labelledby={labelId}
          value={meter.limit === 0 ? share : Math.min(meter.used, meter.limit)}
          max={meter.limit || 1}
          getValueLabel={() =>
            m.valueText(meter.label, used, limit, percent(share))
          }
        />
        {meter.note ? (
          <Typography size={12} className="text-secondary">
            {meter.note}
          </Typography>
        ) : null}
      </li>
    )
  })

  if (layout === 'inline') {
    return (
      <section
        aria-label={title}
        className={cx('@container', className)}
        {...props}
      >
        <div className="flex flex-col gap-3 @lg:flex-row @lg:items-center @lg:gap-6">
          <ul className="flex min-w-0 flex-1 flex-col gap-3">{rows}</ul>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </section>
    )
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className={cx('flex flex-col gap-[var(--pro-block-gap,1rem)]', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <Typography asChild size={headingLevel === 2 ? 18 : 14} semibold>
            <Heading id={`${id}-title`}>{title}</Heading>
          </Typography>
          {period ? (
            <Typography size={12} className="text-secondary">
              {period}
            </Typography>
          ) : null}
        </div>
        {action}
      </div>
      {over.length ? (
        <Alert status="error" action={overLimitAction}>
          <AlertTitle>
            {m.overTitle(over.map((meter) => meter.label).join(', '))}
          </AlertTitle>
          <AlertDescription>{m.overDescription}</AlertDescription>
        </Alert>
      ) : null}
      <ul className="flex flex-col gap-5">{rows}</ul>
    </section>
  )
}
