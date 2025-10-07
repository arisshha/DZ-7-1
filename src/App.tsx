import "./App.css";
import Stars from "./components/Stars";

export default function App() {
  return (
    <div className="App">
      <h2>Рейтинг фильмов</h2>

      {/* Пример из задания */}
      <Stars count={1} />
      <Stars count={3} />
      <Stars count={5} />

      {/* Проверка невалидных значений */}
      <Stars count={0} />
      <Stars count={7} />
      <Stars count={2.5} />
    </div>
  );
}
