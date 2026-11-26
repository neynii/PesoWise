import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import BudgetPlanner from "./components/BudgetPlanner.jsx";
import Footer from "./components/Footer.jsx";
import TipCard from "./components/TipCard.jsx";
import logo from "./images/logo.png";
import logoDark from "./images/logo-dark.png";
import piggy from "./images/piggy.png";

// Sample data
const tips = [
  {
    label: "SAVE",
    title: "Pay yourself first",
    short: "Move savings aside as soon as your allowance arrives.",
    detail: "Even ₱200 a week becomes ₱10,400 in a year. Treat savings like a bill you must pay.",
  },
  {
    label: "SPEND",
    title: "Separate needs from wants",
    short: "Needs keep you going. Wants are nice to have.",
    detail: "Fare, food, and school supplies are needs. Milk tea and new skins are wants. Cap your wants.",
  },
  {
    label: "TRACK",
    title: "Track daily spending",
    short: "What you do not measure, you cannot manage.",
    detail: "Use the planner below. Write each expense once a day so small buys do not slip by.",
  },
  {
    label: "PROTECT",
    title: "Build an emergency fund",
    short: "A small cushion protects you from surprises.",
    detail: "Start with ₱1,000, then grow it toward one month of basic expenses.",
  },
];

function App() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  let heroLogo = logo;
  if (theme === "dark") {
    heroLogo = logoDark;
  }

  return (
    <div className="app" data-theme={theme}>
      <Navbar theme={theme} />

      <main id="main">
        <section id="home" className="hero">
          <div className="hero-text">
            <p className="eyebrow">Student budget buddy</p>
            <h1 className="site-title">Make every <span>peso</span> count.</h1>
            <p className="lead"> PesoWise is a simple budget buddy for <b>students</b> who want to make their allowance last until the <i>next</i> allowance. </p>
            <p> Learn the basics, then plan your month with the <u>budget planner</u>.<br />Try the tips first, then add your own expenses. </p>

            <p className="tagline">Plan it. Track it. Make it last.</p>

            <a className="btn" href="#planner">Start planning</a>
          </div>
          <img className="hero-art" src={heroLogo} alt="PesoWise logo" />
        </section>

        <section id="tips">
          <h2>Budgeting Tips</h2>
          <div className="card-grid">
            {tips.map((tip) => (
              <TipCard
                key={tip.label}
                label={tip.label}
                title={tip.title}
                short={tip.short}
                detail={tip.detail}
              />
            ))}
          </div>
        </section>

        <section id="planner">
          <h2>Budget Planner</h2>
          <BudgetPlanner />
        </section>

        <section id="rule">
          <h2>The 50/30/20 Rule</h2>
          <p className="section-lead">A popular way to split money. Example based on a monthly allowance of ₱20,000:</p>
          <div className="split">
          <div className="table-wrap">
            <table>
              <tbody>
                <tr><th colSpan="3">50/30/20 Budget Split</th></tr>
                <tr><th>Category</th><th>Share</th><th>Amount</th></tr>
                <tr><td>Needs</td><td>50%</td><td>₱10,000</td></tr>
                <tr><td>Wants</td><td>30%</td><td>₱6,000</td></tr>
                <tr><td>Savings</td><td>20%</td><td>₱4,000</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <p>Formula:</p>
            <pre>{"amount = allowance * share\nneeds = 20000 * 0.50 = 10000"}</pre>
          </div>
          </div>
        </section>

        <section id="steps">
          <h2>How to Make a Budget</h2>
          <ol>
            <li> Write down your income
              <ul>
                <li>Allowance</li>
                <li>Part-time pay or gifts</li>
              </ul>
            </li>
            <li> List your expenses
              <ul>
                <li>Needs: food, fare, school</li>
                <li>Wants: fun, shopping</li>
              </ul>
            </li>
            <li>Set a limit for each category</li>
            <li>Track, review, and adjust weekly</li>
          </ol>
          <hr />
          <aside className="sideimg">
            <img src={piggy} alt="Green piggy bank" />
            <p>
              Want to learn more? Visit the{" "}
              <a href="https://www.bsp.gov.ph/SitePages/Default.aspx" target="_blank" rel="noreferrer">
                Bangko Sentral ng Pilipinas
              </a>{" "}
              for financial education.
            </p>
          </aside>
        </section>
      </main>

      <Footer theme={theme} onToggleTheme={toggleTheme} />
    </div>
  );
}

export default App;