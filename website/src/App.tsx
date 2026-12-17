import chapters from "./demo.json";
import { useState, useEffect, useRef } from "react";
import {
  ReceiptText,
  Download,
  Play,
  Menu,
  X,
  WifiOff,
  Printer,
  QrCode,
  CodeXml,
  Check,
  ArrowRight,
  Monitor,
  Smartphone,
  ArrowUpRight,
  Plus,
  RotateCcw,
  Mail,
} from "lucide-react";

const nav = {
  home: "Home",
  features: "Features",
  demo: "Demo",
  printer: "Print test",
  faq: "FAQ",
  contact: "Contact",
};
const aliases: Record<string, string> = {
  "demo-video": "demo",
  hardware: "downloads",
  specs: "downloads",
  simulator: "printer",
  top: "home",
  try: "home",
};
const source = "https://github.com/Tusharjain-19/Billing-Pos";
const benefits = [
  [WifiOff, "Works offline", "Bill without internet"],
  [QrCode, "UPI payments", "QR codes for each bill"],
  [Printer, "Thermal printing", "58 mm and 80 mm rolls"],
  [CodeXml, "Open source", "Free to use and modify"],
] as const;
const screens = [
  [
    "01_rapid_billing",
    "Counter billing",
    "Pick items, change quantities and settle the order with cash or UPI.",
  ],
  [
    "02_menu_inventory",
    "Menu & inventory",
    "Organize items by category and keep prices up to date.",
  ],
  [
    "03_invoices_ledger",
    "Invoice history",
    "Look up past orders and reprint a customer’s bill.",
  ],
  [
    "04_statutory_gst_reports",
    "GST reports",
    "Review taxable sales and tax amounts for your records.",
  ],
  [
    "05_pos_dashboard",
    "Dashboard",
    "Check the day’s sales and order totals between shifts.",
  ],
  [
    "06_sales_leaderboard",
    "Sales rankings",
    "See which items sell most often when planning your next menu.",
  ],
];
const questions = [
  [
    "How much does Billing Pro cost?",
    "The software is free and open source. There is no subscription. You supply your own device, printer and paper.",
  ],
  [
    "Can I use it without internet?",
    "Yes. After installation you can create bills and print locally without a connection. Online payment services may still need internet.",
  ],
  [
    "How do UPI payments work?",
    "Enter your UPI ID in settings. The app creates a QR code for the bill amount. Confirm payment in your bank or payment app before closing the order.",
  ],
  [
    "Which printers can I use?",
    "Use a compatible ESC/POS thermal printer with 58 mm or 80 mm paper. Match the roll width in settings and run a test print.",
  ],
  [
    "Can I install it on my phone?",
    "The Android package is available on the downloads page. For a desktop counter, choose the Windows installer.",
  ],
  [
    "Where are my records stored?",
    "Records stay on the device. Save regular backups to a separate drive and check your backup before reinstalling or clearing app data.",
  ],
];
function Brand() {
  return (
    <a className="brand" href="#home">
      <ReceiptText />
      Billing Pro <small>POS</small>
    </a>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap split">
          <div>
            <span className="badge">
              <i />
              Free & open source
            </span>
            <h1>
              Fast billing.
              <br />
              <em>Even offline.</em>
            </h1>
            <p>
              Point-of-sale software for restaurants, cafés and retail shops.
              Create bills, accept UPI and print receipts without a monthly fee.
            </p>
            <div className="actions">
              <a className="btn" href="#downloads">
                <Download />
                Download free
              </a>
              <a className="btn line" href="#demo">
                <Play fill="currentColor" />
                Watch demo
              </a>
            </div>
            <div className="platform">
              <Monitor />
              Windows <span /> <Smartphone />
              Android
            </div>
          </div>
          <div className="art">
            <img
              src="printer.png"
              alt="Thermal printer with a sample Billing Pro receipt"
            />
            <div className="float">
              <Check />
              Payment received <b>₹150</b>
            </div>
            <div className="float offline">
              <WifiOff />
              Offline mode
            </div>
          </div>
        </div>
      </section>
      <div className="strip">
        <div className="wrap">
          {benefits.map(([Icon, name, desc]) => (
            <div key={name}>
              <Icon />
              <div>
                <strong>{name}</strong>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
      <section id="try" className="wrap page">
        <label>Interactive demo</label>
        <h2>Try a sale</h2>
        <Counter />
      </section>
    </>
  );
}
const menu = [
  ["Masala dosa", 90],
  ["Filter coffee", 60],
  ["Veg thali", 250],
  ["Paneer roll", 180],
  ["Butter naan", 70],
  ["Gulab jamun", 60],
] as const;
const initial = [1, 1, 0, 0, 0, 0];
function Counter({ print = false }) {
  const [qty, set] = useState(initial),
    [width, size] = useState(80),
    [feed, advance] = useState(0),
    [paid, pay] = useState("");
  const sum = qty.reduce((s, n, i) => s + n * menu[i][1], 0);
  function change(i: number, d: number) {
    pay("");
    set(qty.map((n, j) => (j === i ? Math.max(0, n + d) : n)));
  }
  function reset() {
    set(initial);
    pay("");
  }
  return (
    <div className="cols counter">
      <div>
        <div className="menuHeading">
          <h3>Sample menu</h3>
          <button onClick={reset}>
            <RotateCcw />
            Reset
          </button>
        </div>
        <p>
          {print
            ? "Adjust quantities to update the receipt."
            : "Try a sample order. No payment will be taken."}
        </p>
        <div className="products">
          {menu.map(([name, price], i) => (
            <div className="product" key={name}>
              <button className="itemName" onClick={() => change(i, 1)}>
                {name}
                <small>₹{price}</small>
              </button>
              <div className="stepper">
                <button
                  aria-label={"Remove one " + name}
                  disabled={!qty[i]}
                  onClick={() => change(i, -1)}
                >
                  −
                </button>
                <span>{qty[i]}</span>
                <button
                  aria-label={"Add one " + name}
                  onClick={() => change(i, 1)}
                >
                  <Plus />
                </button>
              </div>
            </div>
          ))}
        </div>
        {!print && (
          <a className="testLink" href="#printer">
            Test a printer <ArrowRight />
          </a>
        )}
      </div>
      <div className="tray">
        {print && (
          <div className="paperSettings">
            <strong>Paper width</strong>
            <div>
              {[58, 80].map((w) => (
                <button
                  key={w}
                  aria-pressed={w === width}
                  onClick={() => size(w)}
                >
                  {w} mm
                </button>
              ))}
            </div>
          </div>
        )}{" "}
        <article key={feed} style={{ width: width + "mm" }}>
          <div style={{ textAlign: "center" }}>
            {" "}
            BILLING PRO POS
            <br />
            Sample receipt
          </div>
          <hr />
          {!sum && "Choose an item"}
          {sum > 0 && (
            <table className="receiptLines">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {menu.map(
                  ([name, price], i) =>
                    qty[i] > 0 && (
                      <tr key={name}>
                        <td>{name}</td>
                        <td>{qty[i]}</td>
                        <td>₹{price * qty[i]}</td>
                      </tr>
                    ),
                )}
              </tbody>
            </table>
          )}
          <hr />
          <div className="row">
            Subtotal<span>₹{sum.toFixed(2)}</span>
          </div>{" "}
          <div className="row">
            GST (5%)<span>₹{(sum * 0.05).toFixed(2)}</span>
          </div>
          <strong className="row" aria-live="polite">
            Total <span>₹{(sum * 1.05).toFixed(2)}</span>
          </strong>
        </article>
        <div className="actions">
          {print && (
            <button onClick={() => advance(feed + 1)}>Feed paper</button>
          )}
          {print ? (
            <button
              className="btn"
              disabled={!sum}
              onClick={() => window.print()}
            >
              <Printer />
              Print sample
            </button>
          ) : paid ? (
            <>
              <strong role="status">Demo paid by {paid}</strong>
              <button
                onClick={() => {
                  set(initial.map(() => 0));
                  pay("");
                }}
              >
                New order
              </button>
            </>
          ) : (
            ["Cash", "UPI"].map((m) => (
              <button
                disabled={!sum}
                className="btn"
                key={m}
                onClick={() => pay(m)}
              >
                {m}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
function Features() {
  const [i, select] = useState(0);
  const [file, name, desc] = screens[i],
    url = "assets/screenshots/" + file + ".png";
  return (
    <div className="gallery">
      <div>
        {screens.map(([, title], j) => (
          <button key={title} aria-pressed={i === j} onClick={() => select(j)}>
            {title}
            <ArrowRight />
          </button>
        ))}
      </div>
      <div key={file}>
        <a href={url} target="_blank" rel="noreferrer">
          <img src={url} alt={name + " — open full screenshot"} />
        </a>
        <p>{desc}</p>
      </div>
    </div>
  );
}
declare const __INSTALLERS__: string[];
function Downloads() {
  return (
    <>
      <div className="cols">
        {(
          [
            [
              Monitor,
              "Windows",
              "Windows 10 or 11 · 216 MB",
              "Billing_Pro_POS_Setup_v1.0.0.exe",
              "Run the installer, follow the setup prompts and open Billing Pro from the Start menu.",
            ],
            [
              Smartphone,
              "Android",
              "Phones and POS terminals · 12.5 MB",
              "Billing_Pro_v1.0.apk",
              "Open the downloaded package on your Android device and follow the installation prompts.",
            ],
          ] as const
        ).map(([Icon, name, info, file, steps]) => (
          <div className="card" key={name}>
            <Icon />
            <h3>{name}</h3>
            {info}
            <p>{steps}</p>
            {__INSTALLERS__.includes(file) ? (
              <a className="btn" href={"downloads/" + file} download>
                <Download />
                Download .{file.split(".").pop()}
              </a>
            ) : (
              <a href="#contact">
                Request installer <ArrowRight />
              </a>
            )}
          </div>
        ))}
      </div>
      <h2>Set up your counter</h2>
      <p>
        Enter your shop details and UPI ID, then add your menu and prices.
        Connect a compatible ESC/POS printer and choose 58 mm or 80 mm to match
        your paper roll.
      </p>
      <a href="#printer">
        Test receipt printing <ArrowRight />
      </a>
    </>
  );
}

const pages: Record<string, [string, React.ReactNode]> = {
  features: ["Explore the software", <Features />],
  demo: [
    "See Billing Pro in action",
    <>
      <DemoPlayer />
      <a className="btn" href="#try">
        Try a sale <ArrowRight />
      </a>
    </>,
  ],
  printer: ["Test receipt printing", <Counter print />],
  downloads: ["Download Billing Pro", <Downloads />],
  faq: [
    "Frequently asked questions",
    <>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus />
          </summary>
          <p>{a}</p>
        </details>
      ))}
      <p>
        Still have questions? <a href="#contact">Contact support</a>
      </p>
    </>,
  ],
  contact: [
    "Contact support",
    <>
      <p>
        For setup or printing help, include your device, operating system,
        printer model and what happened. Leave out customer and payment details.
      </p>
      <div className="actions">
        <a className="btn" href="mailto:jaint0910@gmail.com">
          <Mail />
          jaint0910@gmail.com
        </a>
        <a className="btn line" href="https://www.tusharjain.in/contact">
          Contact form <ArrowUpRight />
        </a>
      </div>
      <h2>Project resources</h2>
      <div className="actions">
        <a href={source}>
          Source on GitHub <ArrowUpRight />
        </a>
        <a href="https://www.tusharjain.in">
          Tushar Jain <ArrowUpRight />
        </a>
      </div>
    </>,
  ],
  "404": [
    "Page not found",
    <a href="#home">
      Return home <ArrowRight />
    </a>,
  ],
};
function hash() {
  return location.hash.slice(1).toLowerCase() || "home";
}
export function App() {
  const [route, setRoute] = useState(hash),
    [open, toggle] = useState(false);
  const page = Object.hasOwn(aliases, route) ? aliases[route] : route;
  const [title, body] = Object.hasOwn(pages, page) ? pages[page] : pages["404"];
  useEffect(() => {
    function update() {
      setRoute(hash());
      toggle(false);
    }
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  useEffect(() => {
    document.title =
      "Billing Pro POS | " +
      (page === "home" ? "Free offline billing software" : title);
    if (route === "try") document.getElementById("try")?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [route]);
  const links = Object.entries(nav).map(([id, name]) => (
    <a key={id} href={"#" + id} aria-current={page === id ? "page" : undefined}>
      {name}
    </a>
  ));
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div
          className="wrap"
          onClick={(e) => {
            if ((e.target as Element).closest("a")) toggle(false);
          }}
        >
          <Brand />
          <nav className={open ? "open" : ""}>{links}</nav>
          <a className="btn" href="#downloads">
            <Download />
            Download
          </a>
          <button
            className="menu"
            aria-label="Navigation menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main key={page}>
        {page === "home" ? (
          <Home />
        ) : (
          <section className="wrap page">
            <label>Billing Pro POS</label>
            <h1>{title}</h1>
            {body}
          </section>
        )}
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          {links}
          <a href="#downloads">Downloads</a>
          <a href={source}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </footer>
    </>
  );
}

function DemoPlayer() {
  const video = useRef<HTMLVideoElement>(null);

  const [active, setActive] = useState(0);
  function jump(time: number) {
    const player = video.current;
    if (!player) return;
    player.scrollIntoView({ block: "nearest" });
    player.currentTime = time;
    void player.play().catch(() => player.focus());
  }
  function stamp(time: number) {
    return (
      Math.floor(time / 60) +
      ":" +
      String(Math.floor(time % 60)).padStart(2, "0")
    );
  }
  return (
    <>
      <video
        ref={video}
        controls
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => {
          const time = e.currentTarget.currentTime;
          setActive(chapters.filter((c) => c.start <= time).length - 1);
        }}
        aria-label="Billing Pro POS illustrated café walkthrough"
        poster="assets/demo/billing_pos_demo.jpg"
        src="assets/demo/billing_pos_demo.mp4"
      >
        <track
          default
          kind="captions"
          srcLang="en"
          label="English"
          src="assets/demo/billing_pos_demo.vtt"
        />
      </video>
      <div className="chapters" role="group" aria-label="Jump to chapter">
        {chapters.map(({ name, start }, i) => (
          <button
            key={name}
            aria-current={active === i ? "step" : undefined}
            onClick={() => jump(start)}
          >
            <small>{stamp(start)}</small>
            {name}
          </button>
        ))}
      </div>
      <details className="transcript">
        <summary>
          Read the transcript <Plus />
        </summary>
        <p>
          This illustrated walkthrough uses sample data and synthetic narration.
          The app layout may vary by device.
        </p>
        {chapters.map(({ name, start, text }) => (
          <div key={name}>
            <button onClick={() => jump(start)}>
              {stamp(start)} · {name}
            </button>
            <p>{text}</p>
          </div>
        ))}
      </details>
    </>
  );
}
