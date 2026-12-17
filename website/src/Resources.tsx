import { ArrowUp, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export const source = "https://github.com/Tusharjain-19/Billing-Pos";
const doc = source + "/blob/main/";
const agreement = doc + "LEGAL.md";
const groups = [
  [
    "Product",
    [
      ["Features", "#features"],
      ["Watch demo", "#demo"],
      ["Try a sale", "#try"],
      ["Downloads", "#downloads"],
    ],
  ],
  [
    "Help & resources",
    [
      ["User guide", doc + "USER_GUIDE.md"],
      ["Test your printer", "#printer"],
      ["FAQs", "#faq"],
      ["Contact support", "#contact"],
    ],
  ],
  [
    "Legal & trust",
    [
      ["Software licence", "#licence"],
      ["Terms of use", "#terms"],
      ["Privacy policy", "#privacy"],
      ["Security", "#security"],
    ],
  ],
] as const;

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Billing Pro POS home">
      <img src="assets/brand/logo.png" width="44" height="44" alt="" />
      Billing Pro <small>POS</small>
    </a>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footGrid">
          <div className="about">
            <Brand />
            <p>
              Offline billing for restaurants, cafés and retail shops on Windows
              and Android.
            </p>
            <a href={source}>
              View on GitHub <ArrowUpRight />
            </a>
          </div>
          {groups.map(([title, items]) => (
            <div className="linkGroup" key={title}>
              <h2>{title}</h2>
              {items.map(([label, url]) => (
                <a href={url} key={label}>
                  {label}
                  {url.startsWith("https:") && <ArrowUpRight />}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footBase">
          <span>
            © {new Date().getFullYear()} Billing Pro POS / BookMyDine QR. All
            rights reserved.
          </span>
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          >
            Back to top <ArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

function Info({ children }: { children: ReactNode }) {
  return (
    <div className="policy">
      {children}
      <div className="helpLink">
        Questions?{" "}
        <a href="#contact">
          Contact support <ArrowUpRight />
        </a>
      </div>
    </div>
  );
}
export const resources: Record<string, [string, ReactNode]> = {
  licence: [
    "Software licence",
    <Info>
      <p>
        Billing Pro POS is distributed under a proprietary commercial licence.
        The published agreement for version 1.0.0 Enterprise took effect on 8
        October 2026.
      </p>
      <h2>Use in your business</h2>
      <p>
        Authorised users can install the software on multiple devices at their
        business premises, process orders, print bills and export records for
        internal use.
      </p>
      <h2>Sharing and modifications</h2>
      <p>
        Public access to the repository does not grant permission to modify,
        redistribute, rebrand, resell or host the software as a service. Contact
        the project administrators about additional permissions.
      </p>
      <a href={agreement}>
        Read the complete licence agreement <ArrowUpRight />
      </a>
    </Info>,
  ],
  terms: [
    "Terms of use",
    <Info>
      <p>
        The interactive counter uses sample data. It does not place real orders,
        transfer money or issue valid tax invoices. Printing a sample opens your
        device’s print dialogue.
      </p>
      <h2>Using the installed app</h2>
      <p>
        The <a href="#licence">software licence</a> governs business use. Check
        your prices, tax settings and invoices before accepting customer
        payments. Verify each payment separately with your payment provider.
      </p>
      <h2>Hardware and records</h2>
      <p>
        Printer compatibility varies by device and driver. Test your paper width
        before opening for business. Keep your own backups of sales and customer
        records.
      </p>
      <h2>Full terms</h2>
      <p>
        The software is provided as is. See the agreement for warranty
        limitations, liability, trademarks and governing law.
      </p>
      <a href={agreement}>
        Read the full commercial terms <ArrowUpRight />
      </a>
    </Info>,
  ],
  privacy: [
    "Privacy policy",
    <Info>
      <h2>Website and demo</h2>
      <p>
        You can browse without an account. The sample cart stays in this tab’s
        memory and resets when you reload the page. The demo video, captions and
        images are served with the website.
      </p>
      <h2>Cookies and hosting</h2>
      <p>
        The website code does not set advertising cookies or run analytics
        scripts. Your browser may cache files. The hosting provider may process
        technical information such as your IP address, requested files and
        request time when delivering the site.
      </p>
      <h2>Records in the POS app</h2>
      <p>
        The installed app stores invoices, customer details and sales records
        locally on the merchant’s device. The merchant controls exported copies
        and backups. For a question about a purchase, contact the shop that
        issued the receipt.
      </p>
      <h2>Support and external links</h2>
      <p>
        If you email support, the recipient receives your email address and what
        you send. Remove customer and payment details from screenshots. GitHub,
        the external contact form and payment providers handle information under
        their own policies.
      </p>
      <a href="mailto:jaint0910@gmail.com">
        Email a privacy question <ArrowUpRight />
      </a>
    </Info>,
  ],
  security: [
    "Security and backups",
    <Info>
      <h2>Protect your counter</h2>
      <p>
        Limit access to your billing device to authorised staff. Lock the screen
        between shifts and keep the device and printer software up to date.
      </p>
      <h2>Save a backup</h2>
      <p>
        In Settings, open Backup &amp; Restore and choose Download Database
        Backup. Store the file separately from your billing device. Treat it as
        confidential and check your backup before reinstalling.
      </p>
      <h2>Report a problem</h2>
      <p>
        For a sensitive issue,{" "}
        <a href="mailto:jaint0910@gmail.com?subject=Billing%20Pro%20security%20report">
          email the team privately
        </a>{" "}
        with the affected version, device and steps to reproduce. Leave out
        passwords, customer details and database files.
      </p>
      <a href={doc + "SECURITY.md"}>
        Read the security policy <ArrowUpRight />
      </a>
    </Info>,
  ],
};
