export function Typefaces() {
  return (
    <section className="brp-type on-paper" aria-labelledby="type">
      <div className="wrap">
        <h2 id="type" className="display h3">
          Three typefaces
        </h2>
        <div className="brp-serif">
          <p className="display brp-serif-line">Be found by what you prove</p>
          <div className="brp-spec">
            <h3 className="display brp-spec-name">Source Serif 4</h3>
            <p>Headings and names. Regular only, set tight, never bold.</p>
          </div>
        </div>
        <div className="brp-faces">
          <div className="brp-inter">
            <p className="brp-inter-line">
              Check who is really behind a message, a service or an AI agent <b>before you answer.</b>
            </p>
            <div className="brp-spec">
              <h3 className="brp-spec-name">Inter</h3>
              <p>Text, labels and buttons. Regular for reading, semibold for what you can press.</p>
            </div>
          </div>
          <div className="brp-mono">
            <p className="font-mono brp-mono-line">
              did:web:<wbr />
              example.com
            </p>
            <div className="brp-spec">
              <h3 className="font-mono brp-spec-name">IBM Plex Mono</h3>
              <p>
                Identifiers and code, such as this DID, the public address of an organisation or a
                service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
