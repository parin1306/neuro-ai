const models = [
  {
    name: "GPT-5.5",
    company: "OpenAI",
    color: "from-green-400 to-emerald-600",
  },
  {
    name: "Gemini 2.5",
    company: "Google",
    color: "from-blue-400 to-cyan-600",
  },
  {
    name: "Claude 4",
    company: "Anthropic",
    color: "from-orange-400 to-red-500",
  },
  {
    name: "Llama 4",
    company: "Meta",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "DeepSeek",
    company: "DeepSeek AI",
    color: "from-indigo-400 to-blue-600",
  },
  {
    name: "Mistral",
    company: "Mistral AI",
    color: "from-yellow-400 to-orange-500",
  },
];

export default function Models() {
  return (
    <section className="bg-zinc-950 py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            Powered by the Best AI Models
          </h2>

          <p className="mt-4 text-gray-400">
            Access the world's leading AI models from one platform.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {models.map((model) => (
            <div
              key={model.name}
              className="rounded-3xl border border-white/10 bg-zinc-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400"
            >
              <div
                className={`mb-6 h-16 w-16 rounded-2xl bg-gradient-to-r ${model.color}`}
              />

              <h3 className="text-2xl font-bold">
                {model.name}
              </h3>

              <p className="mt-2 text-gray-400">
                {model.company}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}