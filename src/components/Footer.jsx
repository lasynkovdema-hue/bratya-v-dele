export default function Footer() {
  return (
    <footer className="bg-stone border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          <div>
            <img src="/logo.png" alt="Братья в деле"
              className="h-10 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-white/30 text-xs leading-relaxed">
              Ремонт квартир в Краснодаре.<br />
              Работаем под ключ с гарантией результата.
            </p>
          </div>

          <div>
            <p className="text-xs text-white/30 tracking-widest uppercase mb-4">Услуги</p>
            <ul className="space-y-2">
              {['Косметический ремонт', 'Капитальный ремонт', 'Ремонт под ключ', 'Отделочные работы'].map(s => (
                <li key={s}>
                  <a href="#services" className="text-white/40 hover:text-white/70 text-xs transition-colors tracking-wide">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs text-white/30 tracking-widest uppercase mb-4">Контакты</p>
            <div className="space-y-2">
              <a href="tel:+79994112020" className="block text-white/50 hover:text-white text-xs transition-colors">
                +7 (999) 411-20-20
              </a>
              <p className="text-white/30 text-xs">Краснодар</p>
              <p className="text-white/30 text-xs">Пн–Сб: 8:00 – 20:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-2">
          <p className="text-white/20 text-xs">© {new Date().getFullYear()} Братья в деле</p>
          <p className="text-white/10 text-xs">Ремонт квартир · Краснодар</p>
        </div>
      </div>
    </footer>
  )
}
