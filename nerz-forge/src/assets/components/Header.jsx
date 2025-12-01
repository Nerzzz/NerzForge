function Header() {
  return (
    <header className="w-full flex items-center py-2 px-3 justify-between top-0 sticky bg-white">
        <a className="flex gap-2.5 items-center group" href="/">
            <img src="/images/dark.png" alt="Logo em forma de bigorna"
            className="h-[14pt] md:group-hover:animate-[floater_1s_ease-in-out_infinite]" />
            <span className="md:inline hidden text-[14pt] font-medium">NerzForge</span>
        </a>
        <nav className="flex gap-6 font-normal">
          <a href="" className="hover:opacity-60">Projetos</a>
          <a href="" className="hover:opacity-60">Conhecimentos</a>
          <a href="#contact" className="hover:opacity-60">Contato</a>
        </nav>
    </header>
  )
}

export default Header