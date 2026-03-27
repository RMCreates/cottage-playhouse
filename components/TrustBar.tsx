export default function TrustBar() {
  const items = [
    { icon: "🏡", text: "Family-Owned & Operated" },
    { icon: "🌳", text: "Nature-Rich Environment" },
    { icon: "🎨", text: "Play-Based Learning" },
    { icon: "⭐", text: "Price Guarantee" },
  ];

  return (
    <div
      className="w-full py-3"
      style={{ backgroundColor: "var(--teal)" }}
    >
      <div className="mx-auto max-w-7xl px-4">
        <ul
          className="flex flex-nowrap items-center justify-center gap-6 sm:gap-10 text-white text-sm font-semibold"
          style={{ fontFamily: "var(--font-nunito-sans), sans-serif" }}
        >
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-2 whitespace-nowrap">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
