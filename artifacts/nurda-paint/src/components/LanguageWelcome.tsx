import type { ReactNode } from 'react';
import './LanguageWelcome.css';

type Language = 'en' | 'tr' | 'ar';

export type LanguageWelcomeProps = {
  onSelect: (lang: Language) => void;
};

const languages: { id: Language; label: string; native: string; index: string }[] = [
  { id: 'en', label: 'English', native: 'Continue in English', index: '01' },
  { id: 'tr', label: 'Türkçe', native: 'Türkçe devam et', index: '02' },
  { id: 'ar', label: 'العربية', native: 'تابع باللغة العربية', index: '03' },
];

export default function LanguageWelcome({ onSelect }: LanguageWelcomeProps): ReactNode {
  return (
    <main className="nurda-welcome" aria-labelledby="nurda-welcome-title">
      <div className="nurda-welcome__grain" aria-hidden="true" />
      <header className="nurda-welcome__top">
        <div className="nurda-welcome__logo-frame">
          <img
            className="nurda-welcome__logo"
            src="/brand/nurda-wordmark.webp"
            alt="NURDA"
            width="220"
            height="56"
          />
        </div>
        <span className="nurda-welcome__location">NURDA Paint <i aria-hidden="true" /> Permolit distributor</span>
      </header>

      <div className="nurda-welcome__body">
        <section className="nurda-welcome__intro">
          <p className="nurda-welcome__eyebrow">Colour studio · Zakho, Iraq</p>
          <div className="nurda-welcome__headline-wrap">
            <span className="nurda-welcome__orbit" aria-hidden="true" />
            <h1 id="nurda-welcome-title" className="nurda-welcome__title">
              Welcome<span className="nurda-welcome__title-dot">.</span>
            </h1>
          </div>
          <p className="nurda-welcome__greeting" lang="tr">Hoş geldiniz <span>·</span> <b lang="ar" dir="rtl">أهلاً بكم</b></p>
          <p className="nurda-welcome__description">
            Choose a language to explore NURDA Paint.
          </p>
        </section>

        <section className="nurda-welcome__choice" aria-labelledby="nurda-language-heading">
          <div className="nurda-welcome__choice-head">
            <h2 id="nurda-language-heading">Select your language</h2>
            <span aria-hidden="true">03</span>
          </div>
          <div className="nurda-welcome__language-list">
            {languages.map((language) => (
              <button
                className="nurda-welcome__language"
                key={language.id}
                type="button"
                onClick={() => onSelect(language.id)}
                lang={language.id}
                dir={language.id === 'ar' ? 'rtl' : 'ltr'}
                data-testid={`button-language-${language.id}`}
                aria-label={language.native}
              >
                <span className="nurda-welcome__language-index" aria-hidden="true">{language.index}</span>
                <span className="nurda-welcome__language-name">{language.label}</span>
                <span className="nurda-welcome__language-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <p className="nurda-welcome__note"><span aria-hidden="true" /> You can change your language at any time.</p>
        </section>
      </div>

      <footer className="nurda-welcome__footer">
        <span>Select language</span>
        <span className="nurda-welcome__footer-rule" aria-hidden="true" />
        <span lang="tr">Dil seçin</span>
        <span className="nurda-welcome__footer-year" lang="ar" dir="rtl">اختر اللغة</span>
      </footer>
    </main>
  );
}
