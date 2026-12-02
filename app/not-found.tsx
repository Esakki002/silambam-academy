import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-warm pt-24">
      <span className="font-tamil text-saffron text-base font-semibold tracking-widest uppercase mb-2">
        பக்கம் கிடைக்கவில்லை
      </span>
      <h1 className="font-serif text-5xl sm:text-6xl font-black text-navy mb-4">
        404
      </h1>
      <p className="text-steel max-w-md text-base sm:text-lg mb-8 font-sans">
        The page you are looking for does not exist or has been relocated.
      </p>
      <Button href="/" variant="primary" size="lg">
        Return to Home Page
      </Button>
    </div>
  );
}

