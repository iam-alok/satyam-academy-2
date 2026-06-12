export const WHATSAPP_NUMBER = '917000472701';

export function createWhatsAppUrl(form) {
  const message = [
    '🎓 NEW ENQUIRY - Satyam Academy',
    '',
    `👤 Name: ${form.name}`,
    `🎂 Age: ${form.age}`,
    `📧 Email: ${form.email}`,
    `📱 Phone: ${form.phone}`,
    `📍 Address: ${form.address}`,
    `📚 Course: ${form.course}`,
    `⏰ Batch: ${form.batch}`,
    `💬 Message: ${form.message || 'N/A'}`,
  ].join('\n');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
