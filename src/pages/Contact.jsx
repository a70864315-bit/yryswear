import { SHOP, waLink } from '../data/shop';
import { Title, useTitle } from '../components/Extras';

const FAQ = [
  ['Жеткирүү канча убакыт алат?', 'Ош шаары боюнча — 1 күн, башка шаарларга — 2–4 күн.'],
  ['Кантип төлөсөм болот?', 'Товарды алганда накталай же банк картасына которуу аркылуу.'],
  ['Өлчөмү туура келбесе эмне кылам?', '14 күндүн ичинде өлчөмүн алмаштырып беребиз.'],
  ['Чапанды өзүмдүн өлчөмүмө тиктирсем болобу?', 'Ооба, WhatsApp аркылуу жазыңыз.'],
];

export default function Contact() {
  useTitle('Байланыш');
  return (
    <section className="section page">
      <Title>Биз менен байланышыңыз</Title>
      <div className="contact-grid">
        <a className="c-card" href={`tel:${SHOP.phoneLink}`}><b>📞 Телефон</b><span>{SHOP.phone}</span></a>
        <a className="c-card" href={waLink()} target="_blank" rel="noreferrer"><b>💬 WhatsApp</b><span>{SHOP.whatsappShow}</span></a>
        <a className="c-card" href={`https://instagram.com/${SHOP.instagram}`} target="_blank" rel="noreferrer"><b>📷 Instagram</b><span>@{SHOP.instagram}</span></a>
        <a className="c-card" href={`https://t.me/${SHOP.telegram}`} target="_blank" rel="noreferrer"><b>🤖 Telegram-бот</b><span>@{SHOP.telegram}</span></a>
        <div className="c-card"><b>📍 Дарек</b><span>{SHOP.address}</span></div>
        <div className="c-card"><b>🕘 Иштөө убактысы</b><span>{SHOP.hours}</span></div>
      </div>

      <div className="block">
        <Title>Көп берилүүчү суроолор</Title>
        <div className="faq">
          {FAQ.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
