'use client';

export default function GlobalError(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#f7f3ee] px-6 text-center text-[#23201b]">
        <h1 className="font-serif text-4xl font-normal">Something interrupted your visit.</h1>
        <p className="mt-3 max-w-md text-sm text-[#635b4f]">
          {props.error.message || 'An unexpected error occurred while loading Velvet Botanics.'}
        </p>
        <button
          type="button"
          onClick={props.reset}
          className="mt-6 rounded-sm bg-[#4d6654] px-6 py-3 text-sm font-medium text-[#f7f3ee] hover:bg-[#3d5243]"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
