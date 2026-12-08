'use client'

import { useId, type FormEvent, type InputHTMLAttributes } from 'react'
import {
  deliveryOptions,
  getDeliveryCost,
  getDeliveryOption,
  paymentOptions,
  type DeliveryId,
  type PaymentId,
} from '@/lib/checkout'
import { formatUAH } from '@/lib/products'
import { cn } from '@/lib/utils'

type CheckoutFormProps = {
  subtotal: number
  deliveryId: DeliveryId
  paymentId: PaymentId
  onDeliveryChange: (id: DeliveryId) => void
  onPaymentChange: (id: PaymentId) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  className?: string
}

function Field({ label, hint, className, ...inputProps }: FieldProps) {
  const id = useId()
  const hintId = `${id}-hint`

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {inputProps.required && (
          <span className="text-destructive" aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      <input
        id={id}
        aria-describedby={hint ? hintId : undefined}
        className="h-12 rounded-2xl border border-input bg-card px-4 text-base placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
        {...inputProps}
      />
      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  )
}

function FormSection({ step, title, children }: { step: string; title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-5">
      <h2 className="flex items-center gap-3 font-display text-xl font-bold">
        <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-sm text-primary tabular-nums">
          {step}
        </span>
        {title}
      </h2>
      {children}
    </section>
  )
}

function ChoiceCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  trailing,
}: {
  name: string
  value: string
  checked: boolean
  onChange: () => void
  title: string
  description: string
  trailing?: string
}) {
  return (
    <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/60 has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="mt-1 size-4 accent-primary"
      />
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="font-semibold">{title}</span>
        <span className="text-sm text-muted-foreground">{description}</span>
      </span>
      {trailing && <span className="shrink-0 text-sm font-semibold tabular-nums">{trailing}</span>}
    </label>
  )
}

export function CheckoutForm({
  subtotal,
  deliveryId,
  paymentId,
  onDeliveryChange,
  onPaymentChange,
  onSubmit,
}: CheckoutFormProps) {
  const selectedDelivery = getDeliveryOption(deliveryId)
  const addressLabel =
    deliveryId === 'np-courier' ? 'Вулиця, будинок, квартира' : 'Номер відділення'

  return (
    <form id="checkout-form" onSubmit={onSubmit} className="flex flex-col gap-10">
      <p className="text-sm text-muted-foreground">Поля, позначені зірочкою, обов’язкові.</p>

      <FormSection step="1" title="Контакти">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Ім’я та прізвище" name="name" autoComplete="name" required />
          <Field
            label="Телефон"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            pattern="[+0-9 \(\)\-]{10,19}"
            title="Наприклад, +380 67 123 45 67"
            hint="Для підтвердження замовлення"
            required
          />
          <Field
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            hint="Надішлемо чек і статус замовлення"
            className="sm:col-span-2"
          />
        </div>
      </FormSection>

      <FormSection step="2" title="Доставка">
        <div className="flex flex-col gap-3">
          {deliveryOptions.map((option) => {
            const cost = getDeliveryCost(option, subtotal)
            return (
              <ChoiceCard
                key={option.id}
                name="delivery"
                value={option.id}
                checked={deliveryId === option.id}
                onChange={() => onDeliveryChange(option.id)}
                title={option.label}
                description={option.description}
                trailing={cost === 0 ? 'Безкоштовно' : formatUAH(cost)}
              />
            )
          })}
        </div>

        {selectedDelivery.needsAddress && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Місто" name="city" autoComplete="address-level2" required />
            <Field label={addressLabel} name="address" autoComplete="street-address" required />
          </div>
        )}
      </FormSection>

      <FormSection step="3" title="Оплата">
        <div className="flex flex-col gap-3">
          {paymentOptions.map((option) => (
            <ChoiceCard
              key={option.id}
              name="payment"
              value={option.id}
              checked={paymentId === option.id}
              onChange={() => onPaymentChange(option.id)}
              title={option.label}
              description={option.description}
              trailing={option.fee > 0 ? `+${formatUAH(option.fee)}` : 'Без комісії'}
            />
          ))}
        </div>
      </FormSection>

      <FormSection step="4" title="Коментар">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="order-comment" className="text-sm font-medium">
            Коментар до замовлення <span className="text-muted-foreground">(необов’язково)</span>
          </label>
          <textarea
            id="order-comment"
            name="comment"
            rows={3}
            className="rounded-2xl border border-input bg-card px-4 py-3 text-base placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-ring/25 focus:outline-none"
            placeholder="Наприклад, зручний час для дзвінка"
          />
        </div>
      </FormSection>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input name="consent" type="checkbox" required className="mt-0.5 size-4 accent-primary" />
        <span>Погоджуюсь з обробкою персональних даних і правилами доставки.</span>
      </label>
    </form>
  )
}
