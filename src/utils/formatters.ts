export function formatCurrencyVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(n: number): string {
  return new Intl.NumberFormat('vi-VN').format(n);
}

export function generateOrderCode(): string {
  const chars = '0123456789';
  let result = 'PW-';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function getVietQRUrl(amount: number, orderCode: string): string {
  const bankId = 'mbbank';
  const accountNo = '0968783188';
  const template = 'compact2';
  const accountName = encodeURIComponent('CONG TY TNHH PINEWOODS VIETNAM');
  const memo = encodeURIComponent(`Thanh toan don hang ${orderCode}`);
  return `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?amount=${amount}&addInfo=${memo}&accountName=${accountName}`;
}
