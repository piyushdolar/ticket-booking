export const useAmountFormatter = () => {
  const formatAmount = (
    value: number | string,
    locale: string = 'en-US',
    currency: string = 'USD'
  ): string => {
    const number = typeof value === 'string' ? parseFloat(value) : value

    if (isNaN(number)) return 'Invalid amount'

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(number)
  }

  return {
    formatAmount
  }
}
