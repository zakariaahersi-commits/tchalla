import { useState } from 'react';
import { SPELL_PROMPTS } from '../data';
import type { Challenge, SpellPrompt } from '../types';

type Category = SpellPrompt['category'];

const CATEGORY_LABELS: Record<Category, string> = {
  'landing-page': 'Landing Page',
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  'dm-outreach': 'DM Outreach',
  feedback: 'Feedback',
};

export default function SpellBook({ challenge }: { challenge: Challenge }) {
  const [activeCategory, setActiveCategory] = useState<Category>('landing-page');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = SPELL_PROMPTS.filter((p) => p.category === activeCategory);

  const fillPrompt = (prompt: string): string => {
    return prompt
      .replace(/\[IDEA\]/g, challenge.idea)
      .replace(/\[TARGET\]/g, challenge.targetUser)
      .replace(/\[PAIN\]/g, challenge.painPoint)
      .replace(/\[OBJECTION\]/g, '(paste objection here)');
  };

  const handleCopy = async (prompt: SpellPrompt) => {
    const filled = fillPrompt(prompt.prompt);
    try {
      await navigator.clipboard.writeText(filled);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback: select text in a temporary textarea
      const ta = document.createElement('textarea');
      ta.value = filled;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedId(prompt.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="spellbook">
      <h3>SPELLBOOK</h3>
      <p className="spellbook-desc">
        AI-powered prompts customized for your idea. Copy and paste into ChatGPT or Claude.
      </p>

      <div className="spell-categories">
        {(Object.keys(CATEGORY_LABELS) as Category[]).map((cat) => (
          <button
            key={cat}
            className={`spell-cat ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      <div className="spell-list">
        {filteredPrompts.map((prompt) => (
          <div key={prompt.id} className="spell-card">
            <div className="spell-header">
              <span className="spell-title">{prompt.title}</span>
              <span className="spell-eff">{prompt.effectiveness}% eff.</span>
            </div>
            <pre className="spell-prompt">{fillPrompt(prompt.prompt)}</pre>
            <button className="btn-copy" onClick={() => handleCopy(prompt)}>
              {copiedId === prompt.id ? 'COPIED!' : 'COPY PROMPT'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
