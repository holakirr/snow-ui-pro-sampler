import { Typography } from '@holakirr/snow-ui'
import { type ComponentProps, type ReactNode, useId } from 'react'
import { cx } from '../../lib/class-names'

export type SummaryLineKind =
  | 'item'
  | 'subtotal'
  | 'discount'
  | 'credit'
  | 'fee'
  | 'tax'
  | 'total'
  | 'paid'
  | 'refund'
  | 'net'

export type SummaryLine = {
  id: string
  /** Says what the amount is ("Credit for unused time"), not only a sign. */
  label: ReactNode
  /** In the currency's minor units; negative for credits and discounts. */
  amount: number
  kind?: SummaryLineKind
  /** A second line under the label ("1 Jul – 31 Dec 2026"). */
  note?: ReactNode
}

export type OrderSummaryProps = Omit<ComponentProps<'section'>, 'title'> & {
  lines: SummaryLine[]
  /** ISO 4217. */
  currency: string
  /** @default the browser's (or the server's) locale */
  locale?: string
  /** A heading over the lines; the list is labelled by it. */
  title?: string
  headingLevel?: 2 | 3 | 4
  /** The line set apart with a rule and bold text. @default 'total' */
  emphasis?: 'total' | 'net'
}

const formatMoney = (amount: number, currency: string, locale?: string) => {
  const digits =
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
    }).resolvedOptions().maximumFractionDigits ?? 2
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(
    amount / 10 ** digits,
  )
}

/**
 * Money lines with a total, as a definition list: labels at the start,
 * amounts end-aligned in tabular figures, negative amounts formatted by the
 * locale (its own minus sign).
 */
export const OrderSummary = ({
  lines,
  currency,
  locale,
  title,
  headingLevel = 3,
  emphasis = 'total',
  className,
  ...props
}: OrderSummaryProps) => {
  const id = useId()
  const Heading = `h${headingLevel}` as const
  return (
    <section
      aria-labelledby={title ? `${id}-title` : undefined}
      className={cx('flex flex-col gap-3', className)}
      {...props}
    >
      {title ? (
        <Typography asChild size={14} semibold>
          <Heading id={`${id}-title`}>{title}</Heading>
        </Typography>
      ) : null}
      <dl className="flex flex-col gap-2">
        {lines.map((line) => {
          const strong = line.kind === emphasis
          return (
            <div
              key={line.id}
              className={cx(
                'flex items-start justify-between gap-4',
                strong && 'mt-1 border-t-[0.5px] border-black-10 pt-3',
              )}
            >
              <dt className="flex min-w-0 flex-col">
                <Typography size={14} semibold={strong}>
                  {line.label}
                </Typography>
                {line.note ? (
                  <Typography size={12} className="text-secondary">
                    {line.note}
                  </Typography>
                ) : null}
              </dt>
              <dd className="shrink-0 text-end tabular-nums">
                <Typography size={14} semibold={strong}>
                  {formatMoney(line.amount, currency, locale)}
                </Typography>
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
