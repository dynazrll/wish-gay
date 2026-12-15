interface FooterProps {
  ownerName: string;
  onNavigateAdmin: () => void;
}

export function Footer({ ownerName, onNavigateAdmin }: FooterProps) {
  return (
    <footer className="border-t-2 border-dashed border-sage-200 bg-sage-50/70 py-8 text-sm font-medium text-sage-600">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {ownerName}
          <span aria-hidden="true" className="ml-1.5 text-blush-300">
            ♡
          </span>
        </p>
        <div className="flex items-center gap-6">
          <a href="#Home" className="transition-colors hover:text-sage-800">
            Back to top ↑
          </a>
          <button
            type="button"
            onClick={onNavigateAdmin}
            className="cursor-pointer transition-colors hover:text-sage-800"
          >
            Admin
          </button>
        </div>
      </div>
    </footer>
  );
}
