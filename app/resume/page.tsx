export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-white dark:bg-black dark:text-white flex flex-col items-center justify-center px-6 py-20">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        My Resume
      </h1>

      <p className="text-gray-600 dark:text-gray-400 mb-10 text-center max-w-xl">
        You can view or download my resume using the button below.
      </p>

      <div className="flex gap-6">
        <a
          href="/resume.pdf"
          target="_blank"
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-white"
        >
          View Resume
        </a>

        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 rounded-xl border border-black/20 dark:border-white/20 hover:border-black/40 dark:hover:border-white/40 transition"
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}
