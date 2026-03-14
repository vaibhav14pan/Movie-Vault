interface NavbarLogoProps {
  onClick: () => void;
  className?: string;
}

export default function NavbarLogo({ onClick, className = "" }: NavbarLogoProps) {
  return (
    <button onClick={onClick} className={`flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity ${className}`}>
      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
        <span className="text-white font-bold text-lg sm:text-xl">M</span>
      </div>
      <h1 className="text-xl sm:text-2xl font-bold text-white">
        Movie <span className="text-amber-400">Vault</span>
      </h1>
    </button>
  );
}
