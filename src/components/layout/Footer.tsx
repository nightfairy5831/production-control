export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 px-6 py-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-2">
        <p className="text-sm text-gray-500">
          &copy; 2026 <span className="font-semibold gradient-text">ProControl</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-400">Production Control System v1.0</span>
          <span className="text-xs text-gray-300">|</span>
          <span className="text-xs text-gray-400">Powered by Next.js</span>
        </div>
      </div>
    </footer>
  );
}
