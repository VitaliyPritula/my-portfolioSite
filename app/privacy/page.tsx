import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Політика конфіденційності",
  description: "Які дані збирає форма заявки на сайті, навіщо вони потрібні і як із ними поводяться.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const Privacy = () => (
  <main className="mx-auto max-w-3xl px-5 py-20 leading-relaxed">
    <Link href="/" className="text-sm font-medium text-accent hover:underline">
      ← На головну
    </Link>
    <h1 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">Політика конфіденційності</h1>
    <p className="mt-4 text-muted">Остання зміна: грудень 2026.</p>

    <section className="mt-10 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Які дані ми отримуємо</h2>
      <p>
        Через форму заявки на сайті ви можете надіслати імʼя, email або нік у Telegram, тип задачі, бюджет,
        бажаний термін і опис проєкту. Сайт не просить і не зберігає паспортних чи платіжних даних.
      </p>
    </section>

    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Навіщо це потрібно</h2>
      <p>
        Дані використовуються лише для того, щоб відповісти на вашу заявку і підготувати оцінку проєкту.
        Вони не передаються третім сторонам для реклами.
      </p>
    </section>

    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Де зберігаються</h2>
      <p>
        Заявка надсилається на поштову скриньку власника сайту. Сам сайт заявки в базі не зберігає. Листування
        зберігається в поштовій скриньці до моменту, коли ви або я видалите його.
      </p>
    </section>

    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Статистика відвідувань</h2>
      <p>
        Сайт використовує Vercel Analytics. Це агрегована статистика відвідувань без cookie і без збору
        особистих даних, щоб бачити, які сторінки корисні.
      </p>
    </section>

    <section className="mt-8 space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">Ваші права</h2>
      <p>
        Ви можете попросити переглянути, виправити або видалити свої дані. Напишіть на
        pritula.vitaly94@gmail.com, і я відповім протягом доби.
      </p>
    </section>
  </main>
);

export default Privacy;
