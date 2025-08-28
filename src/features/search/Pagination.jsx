// ... (imports)
export default function Pagination({ total, page, limit }) {
  // ... (logic remains the same)

  // The outer container with shadow and padding has been removed.
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 mt-8 border-t border-gray-200">
      {/* ... existing pagination content ... */}
    </div>
  );
}