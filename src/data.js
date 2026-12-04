// ✏️ EDIT EVERYTHING HERE — names, dates, venue, WhatsApp number
export const W = {
  bride: 'Sravani',
  groom: 'Karthik',
  brideParents: 'D/o Sri Ramesh Reddy & Smt. Lakshmi',
  groomParents: 'S/o Sri Venkata Rao & Smt. Padmavathi',
  city: 'Anantapur, Andhra Pradesh',
  range: '12 · 13 · 14 February 2027',
  venueName: 'Sri Venkateswara Kalyana Mandapam',
  venueAddress: 'Near Clock Tower, Anantapur – 515001, Andhra Pradesh',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Anantapur+Andhra+Pradesh',
  weddingISO: '2027-02-14T07:30:00+05:30',
  whatsapp: '919999999999', // country code + number, no +
  story: 'A chance meeting by the water, a thousand unhurried conversations, and one quiet certainty: this is home. Two hearts, two families, one beautiful beginning.',
}
export const im = (n) => `${import.meta.env.BASE_URL}images/${String(n).padStart(2, '0')}.webp`

// side = which side the framed art sits on (desktop); text panel takes the other side
export const SCENES = [
  { id: 'hero', img: 14, type: 'hero', label: 'Home' },
  { id: 'invoke', img: 15, side: 'L', label: 'Blessings' },
  { id: 'bless', img: 5, side: 'R', label: 'Grace' },
  { id: 'families', img: 3, side: 'L', pos: 'center top', label: 'Families' },
  { id: 'story', img: 16, side: 'R', label: 'Our story' },
  { id: 'promise', img: 2, side: 'L', label: 'Promise' },
  { id: 'count', img: 17, side: 'R', label: 'Countdown' },
  { id: 'haldi', img: 12, side: 'L', pos: 'center bottom', label: 'Haldi' },
  { id: 'sangeet', img: 13, side: 'R', pos: 'center bottom', label: 'Sangeet' },
  { id: 'reception', img: 11, side: 'L', pos: 'center bottom', label: 'Reception' },
  { id: 'wedding', img: 9, side: 'R', pos: 'center bottom', label: 'Wedding' },
  { id: 'day', img: 1, side: 'L', label: 'Wedding day' },
  { id: 'venue', img: 6, side: 'R', label: 'Venue' },
  { id: 'rsvp', img: 10, side: 'L', label: 'RSVP' },
  { id: 'thanks', img: 7, side: 'R', label: 'Thank you' },
]
export const EVENTS = {
  haldi: { id: 'haldi', title: 'Haldi', te: 'పసుపు వేడుక', date: 'Friday, 12 February 2027', time: '10:00 AM onwards', start: '2027-02-12T10:00:00', text: 'Turmeric, laughter and blessings — come dressed in yellow and join the fun.' },
  sangeet: { id: 'sangeet', title: 'Sangeet', te: 'సంగీత్', date: 'Friday, 12 February 2027', time: '7:00 PM onwards', start: '2027-02-12T19:00:00', text: 'An evening of music, dance and dinner under the stars.' },
  reception: { id: 'reception', title: 'Reception', te: 'విందు', date: 'Saturday, 13 February 2027', time: '7:00 PM onwards', start: '2027-02-13T19:00:00', text: 'Celebrate the newlyweds with us over a grand dinner.' },
  wedding: { id: 'wedding', title: 'Wedding', te: 'వివాహ మహోత్సవం', date: 'Sunday, 14 February 2027', time: 'Muhurtham 7:30 AM', start: '2027-02-14T07:30:00', text: 'Join us as we tie the knot with the blessings of elders and the grace of God.' },
}
export const DAY = [
  ['6:30 AM', 'Ganapathi Puja'], ['7:00 AM', 'Kasi Yatra'], ['7:30 AM', 'Muhurtham · Mangalyadharana'],
  ['8:15 AM', 'Talambralu'], ['9:00 AM', 'Appaginthalu & Blessings'], ['1:00 PM', 'Wedding Feast'],
]
