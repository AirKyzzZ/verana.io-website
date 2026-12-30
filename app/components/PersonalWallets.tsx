import { listPersonalWallets, type PersonalWallet } from "../lib/personal-wallets";
import { LINKS } from "../lib/site";
import "./infrastructure/wallets.css";

function WalletRow({ wallet }: { wallet: PersonalWallet }) {
  const detail = [...wallet.formats, wallet.browser ? "browser" : null].filter(Boolean).join(", ");

  return (
    <li>
      <a
        href={wallet.playgroundUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="infp-wallet"
      >
        <span className="infp-wallet-niche" aria-hidden>
          {wallet.icon ? (
            <img src={wallet.icon} alt="" width={96} height={96} loading="lazy" decoding="async" />
          ) : (
            <span className="display">{wallet.name.charAt(0)}</span>
          )}
        </span>
        <span className="display infp-wallet-name">{wallet.name}</span>
        <span className="infp-wallet-about">
          <span className="infp-wallet-vendor">{wallet.vendor}</span>
          <span>{detail}</span>
        </span>
        <svg viewBox="0 0 48 24" className="infp-wallet-arrow" aria-hidden>
          <path d="M0 12H45M35 2l10 10-10 10" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </a>
    </li>
  );
}

export async function PersonalWallets() {
  const wallets = await listPersonalWallets().catch((error: unknown) => {
    console.error("Personal wallets could not be loaded", error);
    return [];
  });

  return (
    <section id="personal-wallets" className="infp-wallets on-purple">
      <div className="wrap">
        <div className="infp-wallets-head">
          <h2 className="display h2">Choose your personal wallet</h2>
          <div className="infp-wallets-intro">
            <p>
              The app or browser a person uses to receive, hold and show credentials. Before it
              accepts or shares one, each wallet below looks up the issuer or the verifier in the
              public registry and shows you the trust card.
            </p>
          </div>
        </div>
        {wallets.length ? (
          <ul className="infp-wallet-list">
            {wallets.map((wallet) => (
              <WalletRow key={wallet.id} wallet={wallet} />
            ))}
          </ul>
        ) : (
          <p className="infp-wallets-empty">
            The wallet list could not be loaded right now. It comes straight from the Verana
            Playground, where every integrated wallet is listed with its live demo.
          </p>
        )}
        <div className="infp-wallets-foot">
          {wallets.length ? (
            <p>
              This list is read live from the Playground’s wallet registry. Every wallet passed the
              demo-credential loop against the test network.
            </p>
          ) : null}
          <div className="infp-actions">
            <a href={`${LINKS.playground}/personal-wallets`} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
              Try a wallet in the Playground
            </a>
            <a href={`${LINKS.playground}/integrate`} target="_blank" rel="noopener noreferrer" className="link infp-link">
              Add your wallet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
