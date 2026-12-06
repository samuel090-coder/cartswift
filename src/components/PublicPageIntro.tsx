interface PublicPageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

const PublicPageIntro = ({ eyebrow, title, description }: PublicPageIntroProps) => (
  <header className="border-b border-border/40 bg-secondary/20">
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight text-foreground sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  </header>
);

export default PublicPageIntro;