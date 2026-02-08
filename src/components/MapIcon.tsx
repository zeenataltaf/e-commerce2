export default function MapIcon() {
  return (
    <button
      onClick={() => window.open("https://maps.google.com", "_blank")}
      className="text-2xl hover:scale-110 transition"
    >
      📍
    </button>
  );
}
