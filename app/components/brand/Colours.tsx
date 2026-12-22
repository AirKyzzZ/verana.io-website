import { CopyCode } from "./CopyCode";
import { contrast, GREEN_TEXT, HEX, toRgb, type Ink } from "./inks";

function verdict(ratio: number) {
  return ratio >= 4.5 ? "any text" : "large text only";
}

function Field({
  name,
  role,
  inks,
  children,
}: {
  name: Ink;
  role: string;
  inks: Ink[];
  children?: React.ReactNode;
}) {
  const hex = HEX[name];
  return (
    <div className="brp-field" data-ink={name.toLowerCase()}>
      <div className="brp-field-in">
        <h3 className="display brp-field-name">{name}</h3>
        <p className="brp-field-role">{role}</p>
        <div className="brp-field-codes">
          <CopyCode value={hex} large />
          <CopyCode value={toRgb(hex)} />
        </div>
        <ul className="brp-pairs">
          {inks.map((ink) => {
            const ratio = contrast(hex, HEX[ink]);
            return (
              <li key={ink}>
                <span className="display brp-pair" style={{ color: HEX[ink] }}>
                  {ink}
                </span>
                <span className="display brp-pair" style={{ color: HEX[ink] }}>
                  {ratio.toFixed(2)}
                </span>
                <span className="brp-pair-use">{verdict(ratio)}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {children}
    </div>
  );
}

export function Colours() {
  return (
    <section className="brp-colour" aria-labelledby="colour">
      <div className="on-paper">
        <div className="wrap brp-colour-top">
          <h2 id="colour" className="display h2">
            Four colours, and one with a meaning
          </h2>
          <p className="brp-lead">
            Press a code to copy it. The number after each ink is its contrast on that ground. Body
            text needs at least 4.5.
          </p>
        </div>
      </div>
      <div className="brp-fields">
        <Field
          name="Purple"
          role="The main ground. It opens every page and fills the main button."
          inks={["Paper", "Aubergine", "Lilac"]}
        />
        <Field
          name="Aubergine"
          role="The ink for text on light grounds, and the dark ground."
          inks={["Paper", "Lilac", "Green"]}
        />
        <Field
          name="Paper"
          role="The light ground, and the ink for text on dark ones."
          inks={["Aubergine", "Purple"]}
        />
        <div className="brp-last">
          <div className="brp-green">
            <div className="brp-green-in">
              <h3 className="display brp-green-name">Green</h3>
              <p>Only for a check that passed.</p>
              <CopyCode value={HEX.Green} large />
              <CopyCode value={toRgb(HEX.Green)} />
              <p className="brp-green-text">
                As text on paper it becomes <span className="font-mono">{GREEN_TEXT}</span>, contrast{" "}
                {contrast(GREEN_TEXT, HEX.Paper).toFixed(2)}.
              </p>
            </div>
          </div>
          <Field
            name="Lilac"
            role="Second text colour on aubergine, and the keystone while nothing is checked."
            inks={["Aubergine", "Purple"]}
          />
        </div>
      </div>
    </section>
  );
}
