export default function PressPage() {
  return (
    <>
      <PressHero />
      <PressFeatures />
      <PressQuotes />
      <PressKit />
    </>
  );
}

function PressHero() {
  return (
    <section className="px-6 py-20 max-w-4xl mx-auto text-center">
      <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-4">
        Press
      </p>
      <h1 className="text-5xl font-bold tracking-tight mb-6">
        Media & Coverage
      </h1>
      <p className="text-white/50 text-lg leading-relaxed">
        Press mentions, interviews, and critical coverage. For media enquiries
        contact press@authorname.com
      </p>
    </section>
  );
}

const features = [
  {
    outlet: "The New York Times",
    title: "A Voice That Defines a Generation",
    date: "March 2025",
    type: "Review",
    excerpt: "Rarely does a novel arrive with such quiet confidence and devastating emotional precision.",
    color: "from-indigo-500/10 to-purple-500/10",
  },
  {
    outlet: "The Guardian",
    title: "Interview: On Writing, Loss and Finding Home",
    date: "January 2025",
    type: "Interview",
    excerpt: "We sat down with the author to discuss their new novel and the five years it took to write it.",
    color: "from-teal-500/10 to-cyan-500/10",
  },
  {
    outlet: "NPR Books",
    title: "The Hollow Hours Is the Novel of the Year",
    date: "February 2025",
    type: "Feature",
    excerpt: "An extraordinary achievement in contemporary fiction — urgent, tender, and impossible to put down.",
    color: "from-rose-500/10 to-orange-500/10",
  },
  {
    outlet: "Literary Hub",
    title: "10 Debut Novels That Changed Everything",
    date: "December 2024",
    type: "List",
    excerpt: "Hollow Ground remains one of the most assured debut novels of the past decade.",
    color: "from-amber-500/10 to-yellow-500/10",
  },
  {
    outlet: "Vogue",
    title: "The Books We Could Not Stop Talking About",
    date: "November 2024",
    type: "Feature",
    excerpt: "Salt & Silence is a love story disguised as a mystery — gorgeous and heartbreaking.",
    color: "from-pink-500/10 to-rose-500/10",
  },
  {
    outlet: "BBC Culture",
    title: "Writers Reshaping Modern Fiction",
    date: "October 2024",
    type: "Profile",
    excerpt: "One of the most distinctive voices in literary fiction today.",
    color: "from-blue-500/10 to-indigo-500/10",
  },
];

const typeBadgeColor: Record<string, string> = {
  Review: "bg-indigo-500/20 text-indigo-300",
  Interview: "bg-teal-500/20 text-teal-300",
  Feature: "bg-rose-500/20 text-rose-300",
  List: "bg-amber-500/20 text-amber-300",
  Profile: "bg-blue-500/20 text-blue-300",
};

function PressFeatures() {
  return (
    <section className="px-6 py-10 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-8">Recent Coverage</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((item) => (
          <div
            key={item.title}
            className="border border-white/10 rounded-xl p-6 hover:border-white/20 transition-colors flex flex-col"
          >
            <div className={`w-full h-24 rounded-lg bg-gradient-to-br ${item.color} mb-4 flex items-center justify-center`}>
              <span className="text-white/60 font-bold text-lg">{item.outlet}</span>
            </div>
            <div className="flex items-center gap-2 mb-3">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeBadgeColor[item.type]}`}>
                {item.type}
              </span>
              <span className="text-xs text-white/30">{item.date}</span>
            </div>
            <h3 className="text-base font-semibold mb-2 leading-snug">{item.title}</h3>
            <p className="text-sm text-white/50 leading-relaxed flex-1 italic">
              "{item.excerpt}"
            </p>
            <button className="mt-4 text-sm text-indigo-400 hover:text-indigo-300 transition-colors text-left">
              Read full piece →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

const quotes = [
  { text: "A stunning achievement in contemporary fiction.", source: "The New York Times" },
  { text: "Breathtaking in its scope and tenderness.", source: "The Guardian" },
  { text: "One of the great literary voices of our time.", source: "NPR Books" },
];

function PressQuotes() {
  return (
    <section className="px-6 py-20 border-t border-white/10 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-10 text-center">What Critics Are Saying</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {quotes.map((q) => (
          <div key={q.source} className="border border-white/10 rounded-xl p-6 text-center">
            <p className="text-white/70 italic leading-relaxed mb-4">"{q.text}"</p>
            <p className="text-indigo-400 text-sm font-medium">{q.source}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PressKit() {
  return (
    <section className="px-6 py-20 border-t border-white/10">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Press Kit</h2>
        <p className="text-white/50 leading-relaxed mb-8">
          Download the official press kit including high-resolution author photos,
          book covers, biography, and contact information for media enquiries.
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Download Press Kit
          </button>
          <button className="border border-white/20 text-white/60 hover:text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Contact Press Team
          </button>
        </div>
      </div>
    </section>
  );
}