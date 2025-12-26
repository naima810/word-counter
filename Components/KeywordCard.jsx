export default function KeywordCard() {
  return (
    <div className="w-full md:w-3/10 bg-slate-700 dark:bg-gray-800 p-6 rounded-lg shadow-lg flex flex-col gap-4">
      {/* Placeholder for ad or image */}
      <div className="h-24 w-full bg-gray-600 rounded-md flex items-center justify-center text-gray-300">
        Ad / Image
      </div>

      {/* Keyword content */}
      <div className="text-white font-semibold text-center">
       Keywords
      </div>
    </div>
  );
}
