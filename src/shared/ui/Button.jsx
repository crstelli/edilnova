function Button({ children }) {
  return (
    <button className="mt-10 cursor-pointer rounded-md border-2 border-orange-400/90 px-4 py-1 text-lg text-orange-400/90 duration-150 hover:bg-orange-400/90 hover:text-white sm:px-6 sm:py-2 sm:text-xl">
      {children}
    </button>
  );
}

export { Button };
