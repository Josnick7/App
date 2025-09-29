import { useState, useEffect } from "react";

function App() {
  const [gifts, setGifts] = useState([]);

  useEffect(() => {
    async function fetchGifts() {
      try {
        // Получаем список подарков через Telegram Mini App API
        const tg = window.Telegram.WebApp; // объект WebApp
        const userId = tg.initDataUnsafe.user.id;

        // Пример запроса через Telegram API (псевдокод, нужно использовать метод Mini App API для подарков)
        const response = await fetch(`https://api.telegram.org/bot<BOT_TOKEN>/getUserGifts?user_id=${userId}`);
        const data = await response.json();
        setGifts(data.gifts || []);
      } catch (e) {
        console.error(e);
      }
    }

    fetchGifts();
  }, []);

  const sendGift = async (giftId) => {
    const buyerChatId = prompt("Введите chat_id покупателя для отправки карточки");

    // Отправляем сообщение через бот
    await fetch(`https://api.telegram.org/bot<BOT_TOKEN>/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: buyerChatId,
        text: `🎁 Подарок: ${giftId}\nСтатус: доступен для передачи`
      })
    });

    alert("Карточка отправлена покупателю!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Ваши подарки</h1>
      <ul>
        {gifts.map(gift => (
          <li key={gift.id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: "10px" }}>
            <img src={gift.image} width={100} alt={gift.name} /><br />
            <strong>{gift.name}</strong><br />
            Статус: доступен для передачи<br />
            <button onClick={() => sendGift(gift.id)}>Отправить покупателю</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;