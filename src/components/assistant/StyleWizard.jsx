import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Sparkles, Wallet } from 'lucide-react';
import { products } from '../../data/products';
import { formatPrice } from '../../utils/format';
import ProductCard from '../common/ProductCard';

const steps = [
  { key: 'audience', title: 'Who are we styling?', choices: ['Women', 'Men', 'All styles'], hint: 'All styles keeps men’s and women’s outfit combinations separate.' },
  { key: 'budget', title: 'What is your budget?', type: 'budget', hint: 'We keep the listed item total within this amount.' },
  { key: 'occasion', title: 'Where are you going?', choices: ['College', 'Everyday', 'Date night', 'Work', 'Festive'], hint: 'Choose the occasion.' },
  { key: 'style', title: 'What feels like you?', choices: ['Casual', 'Minimal', 'Streetwear', 'Smart casual'], hint: 'Choose your style direction.' },
  { key: 'fit', title: 'How do you like your fit?', choices: ['Regular', 'Relaxed', 'Oversized'], hint: 'Fit is a preference, not a live stock check.' },
];

function buildRecommendations(answers) {
  const tops = products.filter((product) => product.category === 'Tops' && product.style.includes(answers.style));
  const bottoms = products.filter((product) => product.category === 'Bottoms' && product.style.includes(answers.style));
  const combinations = [];

  for (const top of tops) {
    for (const bottom of bottoms) {
      const compatible = top.audience === bottom.audience || top.audience === 'Unisex' || bottom.audience === 'Unisex';
      if (!compatible) continue;

      const forMen = [top.audience, bottom.audience].every((value) => value === 'Men' || value === 'Unisex');
      const forWomen = [top.audience, bottom.audience].every((value) => value === 'Women' || value === 'Unisex');
      if (answers.audience === 'Men' && !forMen) continue;
      if (answers.audience === 'Women' && !forWomen) continue;

      const total = top.price + bottom.price;
      if (total > answers.budget) continue;

      const ratings = [top.rating, bottom.rating].filter((value) => Number.isFinite(value));
      const averageRating = ratings.length ? ratings.reduce((sum, value) => sum + value, 0) / ratings.length : 0;
      const fitMatch = top.fit.toLowerCase() === answers.fit.toLowerCase() ? 1 : 0;
      combinations.push({
        id: top.id + '-' + bottom.id,
        items: [top, bottom],
        total,
        averageRating,
        fitMatch,
        audience: top.audience === 'Unisex' ? bottom.audience : top.audience,
      });
    }
  }

  const unique = Array.from(new Map(combinations.map((look) => [look.id, look])).values());
  const byBudget = [...unique].sort((a, b) => a.total - b.total || b.averageRating - a.averageRating);
  const byRating = [...unique].sort((a, b) => b.averageRating - a.averageRating || a.total - b.total);
  const byFit = [...unique].sort((a, b) => b.fitMatch - a.fitMatch || a.total - b.total);
  const selected = [];

  for (const candidate of [byBudget[0], byRating[0], byFit[0], ...byBudget]) {
    if (candidate && !selected.some((look) => look.id === candidate.id) && selected.length < 3) {
      selected.push(candidate);
    }
  }
  return selected;
}

export default function StyleWizard() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({
    audience: 'All styles',
    budget: 1000,
    occasion: 'College',
    style: 'Casual',
    fit: 'Regular',
  });
  const [showResults, setShowResults] = useState(false);
  const results = useMemo(() => buildRecommendations(answers), [answers]);
  const current = steps[step];

  function updateAnswer(key, value) {
    setAnswers((previous) => ({ ...previous, [key]: value }));
  }

  function goNext() {
    if (step < steps.length - 1) setStep((previous) => previous + 1);
    else setShowResults(true);
  }

  function resetWizard() {
    setShowResults(false);
    setStep(0);
  }

  if (showResults) {
    return (
      <section className="container-wide py-10 sm:py-16">
        <button onClick={resetWizard} className="mb-7 inline-flex items-center gap-2 text-xs text-[#77766f]">
          <ArrowLeft size={14} /> Change preferences
        </button>
        <p className="eyebrow text-[#9a805e]">Your marketplace edit</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl">Looks within your budget.</h1>
        <p className="mt-3 text-sm text-[#77766f]">
          {answers.audience} · {answers.occasion} · {answers.style} · {answers.fit} fit preference
        </p>
        <p className="mt-4 text-xs">Maximum budget: <strong>{formatPrice(answers.budget)}</strong></p>

        {results.length > 0 ? (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {results.map((look, index) => (
              <article key={look.id} className="border border-[#e5e0d7] bg-[#fffefa] p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-[#9a805e]">{['BUDGET PICK', 'TOP RATED', 'FIT PREFERENCE'][index]}</span>
                  <span className="text-[10px] text-[#77766f]">{look.audience}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl">{['The budget look', 'The best-rated look', 'Your style pick'][index]}</h2>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {look.items.map((item) => <ProductCard key={item.id} product={item} />)}
                </div>
                <div className="mt-5 flex items-end justify-between border-t border-[#e8e4dc] pt-4">
                  <span className="text-xs text-[#77766f]">Listed item total</span>
                  <strong className="font-display text-2xl">{formatPrice(look.total)}</strong>
                </div>
                <p className="mt-2 text-[10px] text-[#77766f]">
                  {formatPrice(answers.budget - look.total)} remaining. Delivery and checkout charges excluded.
                </p>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-[#e5e0d7] bg-[#fffefa] p-8 text-center">
            <p className="font-display text-2xl">No complete outfit found within this budget.</p>
            <p className="mt-2 text-sm text-[#77766f]">Try increasing the budget or choosing another style.</p>
            <button onClick={() => setShowResults(false)} className="btn-primary mt-5 px-5 py-3 text-xs">Adjust my preferences</button>
          </div>
        )}
        <p className="mt-7 text-[10px] leading-5 text-[#89867e]">
          Recommendations are rule-based combinations of marketplace listing snapshots, not live stock or price checks.
          Check selected variants, merchant ratings, delivery and return details before purchase.
        </p>
      </section>
    );
  }

  return (
    <section className="container-wide py-10 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="mb-7 flex items-center justify-between">
          <div>
            <p className="eyebrow text-[#9a805e]">STYLORA smart stylist</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">Let’s find your look.</h1>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-full bg-[#e9e5dc]"><Sparkles size={21} /></div>
        </div>

        <div className="mb-8 flex gap-1.5" aria-label={'Step ' + (step + 1) + ' of ' + steps.length}>
          {steps.map((item, index) => (
            <div
              key={item.key}
              className={index <= step ? 'h-1.5 flex-1 bg-[#8b704b]' : 'h-1.5 flex-1 bg-[#e2ddd3]'}
            />
          ))}
        </div>

        <div className="border border-[#e5e0d7] bg-[#fffefa] p-6 sm:p-10">
          <p className="text-[10px] font-bold tracking-[.18em] text-[#a18a6b]">STEP 0{step + 1} / 0{steps.length}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{current.title}</h2>
          <p className="mt-2 text-sm text-[#77766f]">{current.hint}</p>

          {current.type === 'budget' ? (
            <div className="mt-9">
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#77766f]">Set your total budget</span>
                <strong className="font-display text-3xl">{formatPrice(answers.budget)}</strong>
              </div>
              <input
                type="range"
                min="300"
                max="10000"
                step="50"
                value={answers.budget}
                onChange={(event) => updateAnswer('budget', Number(event.target.value))}
                className="mt-8 w-full accent-[#8b704b]"
                aria-label="Outfit budget"
              />
              <div className="mt-2 flex justify-between text-[10px] text-[#89867e]"><span>₹300</span><span>₹10,000</span></div>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[500, 1000, 2000].map((amount) => (
                  <button key={amount} onClick={() => updateAnswer('budget', amount)} className="border border-[#e8e4dc] py-3 text-xs">
                    {formatPrice(amount)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {current.choices.map((choice) => (
                <button
                  key={choice}
                  onClick={() => updateAnswer(current.key, choice)}
                  aria-pressed={answers[current.key] === choice}
                  className={answers[current.key] === choice
                    ? 'flex min-h-16 items-center justify-between border border-[#8b704b] bg-[#f1eee7] px-5 py-4 text-left text-sm'
                    : 'flex min-h-16 items-center justify-between border border-[#e8e4dc] px-5 py-4 text-left text-sm'}
                >
                  <span>{choice}</span>
                  {answers[current.key] === choice
                    ? <Check size={17} className="text-[#8b704b}" />
                    : <span className="h-4 w-4 rounded-full border border-[#c8c2b7]" />}
                </button>
              ))}
            </div>
          )}

          <div className="mt-10 flex items-center justify-between border-t border-[#e8e4dc] pt-6">
            <button disabled={step === 0} onClick={() => setStep((previous) => previous - 1)} className="inline-flex items-center gap-2 text-xs text-[#77766f] disabled:opacity-30">
              <ArrowLeft size={15} /> Back
            </button>
            <button onClick={goNext} className="btn-primary inline-flex h-12 items-center gap-3 px-6 text-xs font-semibold">
              {step === steps.length - 1 ? 'Build my looks' : 'Continue'} <ArrowRight size={15} />
            </button>
          </div>
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] text-[#8b8982]">
          <Wallet size={13} /> Your selections stay in this browser and are not sent to a STYLORA server.
        </p>
      </div>
    </section>
  );
}
