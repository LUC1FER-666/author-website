export default function SuccessPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
        <p className="text-white/50 mb-8">
          Thank you for your purchase. Your books have been added to your
          digital library.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="/library" className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg transition-colors">
            Go to My Library
          </a>
          <a href="/books" className="border border-white/20 text-white/60 hover:text-white px-6 py-3 rounded-lg transition-colors">
            Browse More Books
          </a>
        </div>
      </div>
    </div>
  );
}