export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-10 left-10 w-40 h-40 bg-pink-300 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-52 h-52 bg-purple-300 rounded-full blur-3xl animate-float" />
    </div>
  );
}
