import { useScrollFade } from '../hooks/useScrollFade'
import { projects } from '../data/cv'
import { SectionLabel } from './About'
import dashboard from '../assets/finanzas/dashboard.jpg'
import movimientos from '../assets/finanzas/movimientos.jpg'
import cuentas from '../assets/finanzas/cuentas.jpg'
import meta from '../assets/finanzas/meta.jpg'
import menu from '../assets/finanzas/menu.jpg'
import blackjack from '../assets/projects/blackjack.jpg'
import traza from '../assets/projects/traza.png'
import bones from '../assets/projects/bones.png'

const covers: Record<string, { src: string; alt: string }> = {
  'BlackJack Project': { src: blackjack, alt: 'Detección en tiempo real de un 4 y una reina de corazones con YOLOv8' },
  ProjectCV2P: { src: traza, alt: 'Cilindro y plano en 3D con la traza resaltada en negro' },
  'Bones & Bytes': { src: bones, alt: 'Pantalla de inicio de XrayAssist' },
}

const finanzasShots = [
  { src: dashboard, label: 'Dashboard' },
  { src: movimientos, label: 'Movimientos' },
  { src: cuentas, label: 'Cuentas' },
  { src: meta, label: 'Nueva meta' },
  { src: menu, label: 'Menú' },
]

export default function Projects() {
  const ref = useScrollFade()

  return (
    <section id="proyectos" ref={ref as React.RefObject<HTMLElement>} className="section-fade py-24 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-5xl mx-auto px-6">
        <SectionLabel>Proyectos</SectionLabel>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((proj) => {
            const Card: React.ElementType = 'url' in proj ? 'a' : 'div'
            return (
            <Card
              key={proj.name}
              {...('url' in proj ? { href: proj.url, target: '_blank', rel: 'noreferrer' } : {})}
              className={`${'featured' in proj ? 'sm:col-span-2 lg:col-span-3 ' : ''}group bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800 rounded-xl p-5 hover:border-zinc-300 dark:hover:border-zinc-600 transition-colors flex flex-col min-w-0`}
            >
              {covers[proj.name] && (
                <img
                  src={covers[proj.name].src}
                  alt={covers[proj.name].alt}
                  loading="lazy"
                  className={`mb-4 w-full aspect-[4/3] rounded-lg bg-white border border-zinc-200 dark:border-zinc-700 ${proj.name === 'ProjectCV2P' ? 'object-contain' : 'object-cover'}`}
                />
              )}
              <div className="flex items-start justify-between mb-3">
                <svg className="w-4 h-4 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
                </svg>
                {'url' in proj && (
                  <svg className="w-4 h-4 text-zinc-300 dark:text-zinc-700 group-hover:text-zinc-500 dark:group-hover:text-zinc-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                </svg>
                )}
              </div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 text-base mb-1">{proj.name}</h3>
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">{proj.repo}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1 max-w-2xl">{proj.description}</p>
              {'featured' in proj && (
                <ul tabIndex={0} aria-label="Capturas de Finanzas" className="mt-5 flex gap-4 overflow-x-auto snap-x pb-2 lg:grid lg:grid-cols-5">
                  {finanzasShots.map(({ src, label }) => (
                    <li key={label} className="w-40 shrink-0 snap-start lg:w-auto">
                      <figure>
                        <img
                          src={src}
                          alt={`Pantalla ${label} de Finanzas en celular`}
                          loading="lazy"
                          width={390}
                          height={740}
                          className="w-full h-auto rounded-2xl border border-zinc-200 dark:border-zinc-700"
                        />
                        <figcaption className="mt-2 text-center text-xs text-zinc-500 dark:text-zinc-400">{label}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex items-center gap-2 mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: proj.langColor }} />
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{proj.lang}</span>
              </div>
            </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
