// Publication edition is fixed at build time, not when the visitor opens the page.
export function pricingEdition(now = new Date()) {
  const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(now)
  if (day >= '2027-02-01') return 'february'
  if (day >= '2027-01-10') return 'announcement'
  return 'january'
}

export function twoHourPricing(edition) {
  const february = edition === 'february'
  const announcement = edition === 'announcement'
  return {
    modified: february ? '2027-02-01' : announcement ? '2027-01-10' : '2027-01-01',
    condition: february ? '平日・15:30までの開始の場合' : '平日・17時前開始の場合',
    caption: february ? '2時間の予約（税込）' : '2時間の予約（税込）｜1月31日ご利用分まで',
    rows: [
      { start: february ? '15:30まで' : '17時前', weekday: '¥14,000', weekend: '¥18,000' },
      ...(february ? [{ start: '16:00・16:30', weekday: '¥15,000', weekend: '¥19,000' }] : []),
      { start: february ? '17:00以降' : '17時以降', weekday: '¥16,000', weekend: '¥20,000' },
    ],
    notice: february ? '' : announcement
      ? '2027年2月1日ご利用分から、2時間コースの16:00・16:30開始は平日15,000円、土日祝19,000円です。'
      : '2月以降の料金は、予約ページで日時を選んでご確認ください。',
  }
}
