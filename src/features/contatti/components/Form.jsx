function Form() {
  return (
    <form className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
      <input
        className="rounded-md border border-neutral-400 bg-neutral-50 px-4 py-1"
        type="text"
        placeholder="Nome"
      />
      <input
        className="rounded-md border border-neutral-400 bg-neutral-50 px-4 py-1"
        type="text"
        placeholder="Cognome"
      />
      <input
        className="rounded-md border border-neutral-400 bg-neutral-50 px-4 py-1"
        type="phone"
        placeholder="Telefono"
      />
      <input
        className="rounded-md border border-neutral-400 bg-neutral-50 px-4 py-1"
        type="email"
        placeholder="Email"
      />
      <textarea
        placeholder="Descrivi il tuo progetto"
        className="resize-none rounded-md border border-neutral-400 bg-neutral-50 px-4 py-1 sm:col-span-2"
      ></textarea>
      <button
        type="submit"
        className="rounded-md bg-orange-400 py-2 font-[Inter] text-xl text-white uppercase sm:col-span-2"
      >
        Invia
      </button>
    </form>
  );
}

export { Form };
