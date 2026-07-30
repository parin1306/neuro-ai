export default function Features() {
  const features = [
    {
      title: "AI Chat",
      description: "Smart conversations powered by advanced AI models.",
      icon: "💬",
    },
    {
      title: "AI Image",
      description: "Generate stunning images in seconds.",
      icon: "🎨",
    },
    {
      title: "AI Video",
      description: "Create cinematic AI videos effortlessly.",
      icon: "🎬",
    },
    {
      title: "AI Voice",
      description: "Convert text into natural human voices.",
      icon: "🎙️",
    },
    {
      title: "AI Coding",
      description: "Generate and debug code with AI assistance.",
      icon: "💻",
    },
    {
      title: "AI Documents",
      description: "Summarize, write and analyze documents instantly.",
      icon: "📄",
    },
  ];

  return (
    <section
      id="features"
      className="bg-black py-24 px-6 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-4">
          Powerful AI Features
        </h2>

        <p className="text-center text-gray-400 mb-14">
          Everything you need in one AI platform.
        </p>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature) => (

            <div
              key={feature.title}
              className="rounded-2xl border border-cyan-500/20 bg-zinc-900 p-8 hover:border-cyan-400 transition"
            >

              <div className="text-5xl mb-5">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400">
                {feature.description}
              </p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}