// Chạy bằng Node.js 18 trở lên. Không cần mạng hoặc gói bên ngoài.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const file = name => new URL(name, import.meta.url);
const source = readFileSync(file('lich-am-2027.csv'), 'utf8').trim().split(/\r?\n/);
assert.equal(source.shift(), 'ngay_duong,ngay_am,thang_am,nam_am,ten_ngay,dip_le');
const calendarName = 'Mùng 1 và ngày rằm 2027 • Việt Nam';
const stamp = '20261227T080000Z'; // Thời điểm biên soạn bản dữ liệu này, theo UTC.
const pad = n => String(n).padStart(2, '0');
const compact = iso => iso.replaceAll('-', '');
const escapeText = s => s.replaceAll('\\', '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, '\\$&');

// Mỗi dòng iCalendar tối đa 75 octet, kể cả dấu cách ở đầu dòng tiếp theo.
function fold(s) {
  let line = '';
  const parts = [];
  for (const char of s) {
    if (Buffer.byteLength(line + char, 'utf8') > 75) {
      parts.push(line);
      line = ' ';
    }
    line += char;
  }
  return [...parts, line].join('\r\n');
}

const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ngay Am Lich//Viet Nam 2027//VI',
  'CALSCALE:GREGORIAN', 'X-WR-CALNAME:' + escapeText(calendarName)];
assert.equal(source.length, 25);
let previous;
const dates = new Set();
for (const [i, row] of source.entries()) {
  const fields = row.split(','); // Nguồn cố định gồm 6 cột, không có dấu phẩy trong giá trị.
  assert.equal(fields.length, 6);
  const [iso, day, month, year, name, holiday] = fields;
  const time = Date.parse(iso + 'T00:00:00Z');
  assert.equal(new Date(time).toISOString().slice(0, 10), iso);
  assert(iso.startsWith('2027-') && !dates.has(iso));
  dates.add(iso);
  assert.equal(Number(day), i % 2 ? 15 : 1);
  assert.equal(Number(month), Math.floor(i / 2) || 12);
  assert.equal(Number(year), i < 2 ? 2026 : 2027);
  if (i > 0) {
    const days = (time - previous) / 86400000;
    assert(i % 2 ? days === 14 : [15, 16].includes(days), 'Kiểm tra lại ngày ' + iso);
  }
  previous = time;
  // DTEND của sự kiện cả ngày là ngày kế tiếp, không tính vào sự kiện.
  const end = new Date(time + 86400000).toISOString().slice(0, 10);
  const title = name + (holiday ? ' · ' + holiday : '');
  const lunar = [pad(day), pad(month), year].join('/');
  const animal = year === '2026' ? 'Bính Ngọ' : 'Đinh Mùi';
  lines.push('BEGIN:VEVENT', 'UID:am-' + year + pad(month) + pad(day) + '@ngayamlich.net',
    'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + compact(iso), 'DTEND;VALUE=DATE:' + compact(end),
    'SUMMARY:' + escapeText(title),
    'DESCRIPTION:' + escapeText(lunar + ' âm lịch, năm ' + animal + '. Lịch Việt Nam (UTC+7).'),
    'TRANSP:TRANSPARENT', 'END:VEVENT');
}
lines.push('END:VCALENDAR');
const output = lines.map(fold).join('\r\n') + '\r\n';
assert.equal(output.replace(/\r\n /g, ''), lines.join('\r\n') + '\r\n');
writeFileSync(file('lich-am-2027.ics'), output, 'utf8');
console.log('Đã tạo lich-am-2027.ics với ' + dates.size + ' sự kiện cả ngày.');
