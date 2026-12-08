import { useId, type ReactNode } from 'react'
import { deliveryOptions, paymentOptions, getDeliveryOption, type DeliveryId, type PaymentId } from '@/lib/checkout'
import { formatPrice } from '@/lib/format'
import type { CheckoutFieldErrors, CheckoutFields, TextFieldName } from '@/lib/order'
import { cn } from '@/lib/utils'

type CheckoutFormProps = {
  fields: CheckoutFields
  errors: CheckoutFieldErrors
  onTextChange: (name: TextFieldName, value: string) => void
  onDeliveryChange: (id: DeliveryId) => void
  onPaymentChange: (id: PaymentId) => void
  onConsentChange: (checked: boolean) => void
}

function FormSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 sm:p-8">
      <h2 id={id} className="font-display text-xl font-bold text-foreground">
        {title}
      </h2>
      {children}
    </section>
  )
}

type TextFieldProps = {
  name: TextFieldName
  label: string
  value: string
  error?: string
  onChange: (name: TextFieldName, value: string) => void
  type?: string
  autoComplete?: string
  required?: boolean
  placeholder?: string
  hint?: string
  multiline?: boolean
}

function TextField({
  name,
  label,
  value,
  error,
  onChange,
  type = 'text',
  autoComplete,
  required = false,
  placeholder,
  hint,
  multiline = false,
}: TextFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const hintId = `${id}-hint`
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined
  const className = cn(
    'rounded-xl border bg-background px-4 text-base text-foreground placeholder:text-muted-foreground focus:ring-3 focus:outline-none',
    multiline ? 'py-3' : 'h-12',
    error ? 'border-destructive focus:ring-destructive/25' : 'border-border focus:border-primary focus:ring-ring/25',
  )

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-foreground">
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            {' '}
            *
          </span>
        )}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          value={value}
          rows={3}
          maxLength={300}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(name, event.target.value)}
          className={className}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          autoComplete={autoComplete}
          required={required}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(name, event.target.value)}
          className={className}
        />
      )}
      {hint && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function optionPriceLabel(price: number) {
  return price === 0 ? 'Безкоштовно' : formatPrice(price)
}

export function CheckoutForm({
  fields,
  errors,
  onTextChange,
  onDeliveryChange,
  onPaymentChange,
  onConsentChange,
}: CheckoutFormProps) {
  const delivery = getDeliveryOption(fields.deliveryId)

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <FormSection id="contacts-title" title="Контакти">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            name="firstName"
            label="Ім’я"
            value={fields.firstName}
            error={errors.firstName}
            onChange={onTextChange}
            autoComplete="given-name"
            required
          />
          <TextField
            name="lastName"
            label="Прізвище"
            value={fields.lastName}
            error={errors.lastName}
            onChange={onTextChange}
            autoComplete="family-name"
            required
          />
          <TextField
            name="phone"
            label="Телефон"
            type="tel"
            value={fields.phone}
            error={errors.phone}
            onChange={onTextChange}
            autoComplete="tel"
            placeholder="+380 67 123 45 67"
            required
          />
          <TextField
            name="email"
            label="Email"
            type="email"
            value={fields.email}
            error={errors.email}
            onChange={onTextChange}
            autoComplete="email"
            hint="Необов’язково. Надішлемо чек і статус доставки."
          />
        </div>
      </FormSection>

      <FormSection id="delivery-title" title="Доставка">
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">Спосіб доставки</legend>
          {deliveryOptions.map((option) => {
            const isChecked = fields.deliveryId === option.id
            return (
              <label
                key={option.id}
                className={cn(
                  'flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40',
                  isChecked ? 'border-primary bg-secondary' : 'border-border hover:border-primary/60',
                )}
              >
                <input
                  type="radio"
                  name="deliveryId"
                  value={option.id}
                  checked={isChecked}
                  onChange={() => onDeliveryChange(option.id)}
                  className="mt-1 size-4 accent-primary"
                />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="flex items-center justify-between gap-3 font-semibold text-foreground">
                    {option.label}
                    <span className="text-sm tabular-nums">{optionPriceLabel(option.price)}</span>
                  </span>
                  <span className="text-sm text-muted-foreground">{option.description}</span>
                </span>
              </label>
            )
          })}
        </fieldset>

        {delivery.needsAddress && (
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              name="city"
              label="Населений пункт"
              value={fields.city}
              error={errors.city}
              onChange={onTextChange}
              autoComplete="address-level2"
              required
            />
            <TextField
              name="address"
              label="Відділення або адреса"
              value={fields.address}
              error={errors.address}
              onChange={onTextChange}
              autoComplete="street-address"
              placeholder="Відділення №12 або вулиця, будинок, квартира"
              required
            />
          </div>
        )}
      </FormSection>

      <FormSection id="payment-title" title="Оплата">
        <fieldset className="flex flex-col gap-3">
          <legend className="sr-only">Спосіб оплати</legend>
          {paymentOptions.map((option) => {
            const isChecked = fields.paymentId === option.id
            return (
              <label
                key={option.id}
                className={cn(
                  'flex cursor-pointer items-start gap-4 rounded-2xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ring/40',
                  isChecked ? 'border-primary bg-secondary' : 'border-border hover:border-primary/60',
                )}
              >
                <input
                  type="radio"
                  name="paymentId"
                  value={option.id}
                  checked={isChecked}
                  onChange={() => onPaymentChange(option.id)}
                  className="mt-1 size-4 accent-primary"
                />
                <span className="flex flex-1 flex-col gap-1">
                  <span className="flex items-center justify-between gap-3 font-semibold text-foreground">
                    {option.label}
                    {option.fee > 0 && <span className="text-sm tabular-nums">+{formatPrice(option.fee)}</span>}
                  </span>
                  <span className="text-sm text-muted-foreground">{option.description}</span>
                </span>
              </label>
            )
          })}
        </fieldset>
      </FormSection>

      <FormSection id="extras-title" title="Коментар і промокод">
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField
            name="promo"
            label="Промокод"
            value={fields.promo}
            onChange={onTextChange}
            placeholder="Наприклад, PILLS10"
          />
        </div>
        <TextField
          name="comment"
          label="Коментар до замовлення"
          value={fields.comment}
          error={errors.comment}
          onChange={onTextChange}
          placeholder="Побажання для курʼєра або фармацевта"
          multiline
        />
        <div className="flex flex-col gap-2">
          <label className="flex items-start gap-3 text-sm text-foreground">
            <input
              type="checkbox"
              name="consent"
              value="on"
              checked={fields.consent}
              onChange={(event) => onConsentChange(event.target.checked)}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? 'consent-error' : undefined}
              className="mt-0.5 size-4 shrink-0 accent-primary"
            />
            <span>Погоджуюся на обробку персональних даних для оформлення замовлення.</span>
          </label>
          {errors.consent && (
            <p id="consent-error" className="text-sm text-destructive">
              {errors.consent}
            </p>
          )}
        </div>
      </FormSection>
    </div>
  )
}
