
import "./App.css";

import ProfileCard from "./components/ProfileCard";
import ProductCard from "./components/ProductCard";
import Counter from "./components/Counter";
import LiveTextPreview from "./components/LiveTextPreview";
import PasswordToggle from "./components/PasswordToggle";
import StudentList from "./components/StudentList";
import DigitalClock from "./components/DigitalClock";
import ThemeSwitcher from "./components/ThemeSwitcher";

function App() {
  return (
    <div className="app">

      <section className="task">
        <h2>Task 1 - Profile Cards</h2>
        <ProfileCard />
      </section>

      <section className="task">
        <h2>Task 2 - Product Cards</h2>
        <ProductCard />
      </section>

      <section className="task">
        <h2>Task 3 - Counter</h2>
        <Counter />
      </section>

      <section className="task">
        <h2>Task 4 - Live Text Preview</h2>
        <LiveTextPreview />
      </section>

      <section className="task">
        <h2>Task 5 - Password Visibility</h2>
        <PasswordToggle />
      </section>

      <section className="task">
        <h2>Task 6 - Student List</h2>
        <StudentList />
      </section>

      <section className="task">
        <h2>Task 7 - Digital Clock</h2>
        <DigitalClock />
      </section>

      <section className="task">
        <h2>Task 8 - Theme Switcher</h2>
        <ThemeSwitcher />
      </section>

    </div>
  );
}

export default App;
