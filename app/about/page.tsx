export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AuthorBio />
      <Timeline />
    </>
  );
}

function AboutHero() {
  return (
    <section className="px-6 py-20 max-w-4xl mx-auto text-center">
      <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">
        About
      </p>
      <h1 className="text-5xl font-bold tracking-tight mb-6">
        The person behind the pages
      </h1>
      <p className="text-white/50 text-lg leading-relaxed">
        Aryan Bhatt is an award-winning fiction writer based in Bangalore.
        Their work has been translated into 14 languages and published in
        over 30 countries.
      </p>
    </section>
  );
}

function AuthorBio() {
  const stats = [
    { label: "Books Published", value: "9" },
    { label: "Languages", value: "14" },
    { label: "Countries", value: "30+" },
    { label: "Awards", value: "6" },
  ];

  return (
    <section className="px-10 py-10 max-w-7xl w-full mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
          <span className="text-8xl">✍️</span>
        </div>
        <div>
          <h2 className="text-3xl font-bold mb-6">My Story</h2>
          <p className="text-white/60 leading-relaxed mb-4">
            I grew up in a small town where the library was the only place that
            felt infinite. I wrote my first story at age eight — a detective
            mystery involving a stolen bicycle and a very suspicious cat.
          </p>
          <p className="text-white/60 leading-relaxed mb-4">
            After studying literature at Columbia, I spent three years traveling
            across Southeast Asia, collecting stories from strangers. Those
            experiences became the foundation of my first novel.
          </p>
          <p className="text-white/60 leading-relaxed mb-8">
            Today I live in Brooklyn with my partner and two dogs. I write
            every morning between 5am and 9am, before the world wakes up.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border border-white/10 rounded-xl p-4">
                <p className="text-3xl font-bold text-indigo-400">{stat.value}</p>
                <p className="text-sm text-white/40 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const events = [
  {
    year: "2025",
    title: "The Hollow Hours",
    description: "Latest novel published. Debuted at #3 on the NYT bestseller list.",
  },
  {
    year: "2023",
    title: "PEN/Faulkner Award",
    description: "Won the PEN/Faulkner Award for Fiction for Salt & Silence.",
  },
  {
    year: "2021",
    title: "After the Map",
    description: "Third novel published. Translated into 12 languages within a year.",
  },
  {
    year: "2018",
    title: "Debut Novel",
    description: "First novel published after 4 years of writing and 60 rejections.",
  },
];

function Timeline() {
  return (
    <section className="px-6 py-20 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center">Milestones</h2>
      <div className="relative border-l border-white/10 pl-8 space-y-10">
        {events.map((event) => (
          <div key={event.year} className="relative">
            <div className="absolute -left-10 w-3 h-3 rounded-full bg-indigo-500 mt-1" />
            <p className="text-indigo-400 text-sm font-medium mb-1">{event.year}</p>
            <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
            <p className="text-white/50 text-sm leading-relaxed">{event.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}