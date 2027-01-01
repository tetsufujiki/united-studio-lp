// The builder and the rec Worker use the same JST boundaries, never the visitor's clock.
export function pricingEdition(now = Date.now()) {
  if (now >= Date.parse('2027-02-01T00:00:00+09:00')) return 'february'
  if (now >= Date.parse('2027-01-10T00:00:00+09:00')) return 'announcement'
  return 'january'
}

export function twoHourPricing(edition) {
  if (edition === 'february') {
    return {
      modified: '2027-02-01',
      hourly: true,
      condition: '平日・15:30までの開始の場合',
      caption: '時間帯別料金（1時間あたり・税込）',
      column: '時間帯',
      rows: [
        { start: '13:00〜', weekday: '¥7,000', weekend: '¥9,000' },
        { start: '17:00〜', weekday: '¥8,000', weekend: '¥10,000' },
      ],
      notice: '',
    }
  }

  const announcement = edition === 'announcement'
  return {
    modified: announcement ? '2027-01-10' : '2027-01-01',
    hourly: false,
    condition: '平日・17時前開始の場合',
    caption: '2時間の予約（税込）｜1月31日ご利用分まで',
    column: '開始時刻',
    rows: [
      { start: '17時前', weekday: '¥14,000', weekend: '¥18,000' },
      { start: '17時以降', weekday: '¥16,000', weekend: '¥20,000' },
    ],
    notice: announcement
      ? '2027年2月1日ご利用分から、\n1時間ごとに料金を計算します。\nご予約は引き続き2時間からです。'
      : '2月以降の料金は、予約ページで日時を選んでご確認ください。',
  }
}
