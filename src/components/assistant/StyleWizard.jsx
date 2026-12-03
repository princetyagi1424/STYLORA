import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Wallet } from 'lucide-react';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/format';
import ProductCard from '../common/ProductCard';

const steps = [
  {
    key: 'audience',
    title: 'Who are you shopping for?',
    choices: ['Women', 'Men', 'All styles'],
  },
  {
    key: 'budget',
    title: 'What is your budget?',
    type: 'budget',
  },
  {
    key: 'style',
    title: 'Which style do you prefer?',
    choices: ['Casual', 'Minimal', 'Streetwear', 'Smart casual'],
  },
];

function findLooks({ audience, budget, style }) {
  const tops = products.filter(
    (product) => product.image && product.productUrl && product.category === 'Tops' && product.style.includes(style),
  );
  const bottoms = products.filter(
    (product) => product.image && product.productUrl && product.category === 'Bottoms' && product.style.includes(style),
  );

  const combinations = [];

  for (const top of tops) {
    for (const bottom of bottoms) {
      const isMixedGender =
        top.audience !== bottom.audience &&
        top.audience !== 'Unisex' &&
        bottom.audience !== 'Unisex';

      if (isMixedGender) continue;

      const isMenLook = [top.audience, bottom.audience].every(
        (value) => value === 'Men' || value === 'Unisex',
      );
      const isWomenLook = [top.audience, bottom.audience].every(
        (value) => value === 'Women' || value === 'Unisex',
      );

      if (audience === 'Men' && !isMenLook) continue;
      if (audience === 'Women' && !isWomenLook) continue;

      const total = top.price + bottom.price;
      if (total <= budget) {
        combinations.push({
          id: top.id + '-' + bottom.id,
          items: [top, bottom],
          total,
        });
      }
    }
  }

  const unique = Array.from(
    new Map(combinations.map((look) => [look.id, look])).values(),
  );

  return unique.sort((a, b) => a.total - b.total).slice(0, 3);
}

export default function StyleWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    audience: 'All styles',
    budget: 1000,
    style: 'Casual',
  });
  const [showResults, setShowResults] = useState(false);

  const currentStep = steps[step];
  const looks = useMemo(() => findLooks(answers), [answers]);

  function updateAnswer(key, value) {
    setAnswers((previous) => ({
      ...previous,
      [key]: value,
    }));
  }

  function goBack() {
    setStep((previous) => Math.max(0, previous - 1));
  }

  function goNext() {
    if (step === steps.length - 1) {
      setShowResults(true);
      return;
    }
    setStep((previous) => previous + 1);
  }

  function editPreferences() {
    setShowResults(false);
    setStep(0);
  }

  if (showResults) {
    return (
      <section className="container-wide py-8 sm:py-10">
        <button
          onClick={editPreferences}
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#315b4c]"
        >
          <ArrowLeft size={16} />
          Change preferences
        </button>

        <p className="eyebrow text-[#315b4c]">Options within your budget</p>
        <h1 className="mt-2 text-3xl font-bold">Outfits you can try</h1>
        <p className="mt-2 text-sm text-[#666]">
          {answers.audience} · {answers.style} · Budget {formatPrice(answers.budget)}
        </p>

        {looks.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {looks.map((look) => (
              <article
                key={look.id}
                className="rounded-lg border border-[#e7e7e7] bg-white p-3"
              >
                <p className="text-sm font-bold">Outfit option</p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {look.items.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </div>
                <div className="mt-3 border-t border-[#eee] pt-3">
                  <span className="text-xs text-[#666]">Listed item total</span>
                  <strong className="mt-1 block text-xl">
                    {formatPrice(look.total)}
                  </strong>
                  <small className="text-[10px] text-[#777]">
                    Delivery excluded; store price may change.
                  </small>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-[#e7e7e7] p-6">
            <p className="font-bold">No complete outfit found within this budget.</p>
            <p className="mt-1 text-sm text-[#666]">
              Increase your budget or choose a different style.
            </p>
            <button
              onClick={() => setShowResults(false)}
              className="btn-primary mt-4"
            >
              Change preferences
            </button>
          </div>
        )}

        <p className="mt-6 text-[11px] leading-5 text-[#777]">
          These suggestions are based on marketplace listing snapshots. Verify delivery, size,
          colour, stock and the final checkout total on the store.
        </p>
      </section>
    );
  }

  return (
    <section className="container-wide py-8 sm:py-10">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow text-[#315b4c]">Simple outfit finder</p>
        <h1 className="mt-2 text-3xl font-bold">Build an outfit within your budget</h1>
        <p className="mt-2 text-sm text-[#666]">
          Just 3 quick steps. No account required.
        </p>

        <div className="my-6 flex gap-1.5">
          {steps.map((item, index) => (
            <div
              key={item.key}
              className={
                index <= step
                  ? 'h-1.5 flex-1 rounded bg-[#315b4c]'
                  : 'h-1.5 flex-1 rounded bg-[#e5e5e5]'
              }
            />
          ))}
        </div>

        <div className="rounded-lg border border-[#e7e7e7] bg-white p-5 sm:p-7">
          <p className="text-xs font-bold text-[#315b4c]">
            STEP {step + 1} OF {steps.length}
          </p>
          <h2 className="mt-3 text-xl font-bold">{currentStep.title}</h2>

          {currentStep.type === 'budget' ? (
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#555]">Total budget</span>
                <strong className="text-2xl">{formatPrice(answers.budget)}</strong>
              </div>
              <input
                type="range"
                min="300"
                max="10000"
                step="50"
                value={answers.budget}
                onChange={(event) =>
                  updateAnswer('budget', Number(event.target.value))
                }
                className="mt-5 w-full accent-[#315b4c]"
                aria-label="Total outfit budget"
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {[500, 1000, 2000].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => updateAnswer('budget', amount)}
                    className="pill"
                  >
                    {formatPrice(amount)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {currentStep.choices.map((choice) => {
                const selected = answers[currentStep.key] === choice;
                return (
                  <button
                    key={choice}
                    onClick={() => updateAnswer(currentStep.key, choice)}
                    aria-pressed={selected}
                    className={
                      selected
                        ? 'flex min-h-12 items-center justify-between rounded-md border border-[#315b4c] bg-[#edf4f0] px-4 py-3 text-left text-sm font-semibold text-[#315b4c]'
                        : 'flex min-h-12 items-center justify-between rounded-md border border-[#e2e2e2] px-4 py-3 text-left text-sm font-semibold'
                    }
                  >
                    <span>{choice}</span>
                    {selected ? <Check size={17} /> : null}
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-7 flex items-center justify-between border-t border-[#eee] pt-5">
            <button
              onClick={goBack}
              disabled={step === 0}
              className="btn-outline disabled:opacity-40"
            >
              <ArrowLeft size={15} />
              Back
            </button>
            <button onClick={goNext} className="btn-primary">
              {step === steps.length - 1 ? 'Show outfits' : 'Continue'}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <p className="mt-4 flex items-center gap-2 text-[11px] text-[#777]">
          <Wallet size={14} />
          Your selections stay in this browser.
        </p>
      </div>
    </section>
  );
}
