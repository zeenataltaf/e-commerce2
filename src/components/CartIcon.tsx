export default function CartIcon() {
  return (
    <button className="relative text-2xl hover:scale-110 transition">
      🛒
      <span className="absolute -top-2 -right-2 bg-primary text-white text-xs px-1 rounded-full">
        0
      </span>
    </button>
  );
}
