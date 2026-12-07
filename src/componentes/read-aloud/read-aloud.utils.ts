import { useEffect, useState, type RefObject } from 'react'
import { joinSentences } from '../../lib/speech-text'

/** El texto de un elemento; donde hay un dibujo con nombre (una fracción, un hueco), se dice el nombre. */
function textOf(node: Node): string {
  if (!(node instanceof Element)) return node.textContent ?? ''
  if (node.getAttribute('aria-hidden') === 'true') return ''
  const label = node.getAttribute('aria-label')
  if (label) return ` ${label} `
  return [...node.childNodes].map(textOf).join('')
}

/** Lo que hay escrito ahora mismo en las partes de `ref` que casan con `selector`. */
export function useWrittenText(ref: RefObject<HTMLElement | null>, selector: string) {
  const [text, setText] = useState('')
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const read = () => setText(joinSentences([...root.querySelectorAll(selector)].map(textOf)))
    read()
    const observer = new MutationObserver(read)
    observer.observe(root, { subtree: true, childList: true, characterData: true })
    return () => observer.disconnect()
  }, [ref, selector])
  return text
}
