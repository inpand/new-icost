import React, {useLayoutEffect, useState} from 'react'
import {createPortal} from 'react-dom'
import {Header, Footer} from './Content72'
import css from './site72.css?inline'
function send(event) {
  event.preventDefault()
  const fields = new FormData(event.currentTarget)
  const panel = event.currentTarget.nextElementSibling
  panel.hidden = false
  panel.querySelector('textarea').value = Array.from(fields, ([key,value]) => key + ': ' + value).join('\n')
  panel.querySelector('p').textContent = ''
  panel.scrollIntoView({block:'nearest'})
}

async function draftAction(event) {
  const button = event.target.closest('button')
  if (!['copy-draft','download-draft'].includes(button?.id)) return
  const panel = button.closest('#draft-panel')
  const text = panel.querySelector('textarea')
  if (button.id === 'copy-draft') {
    try {
      await navigator.clipboard.writeText(text.value)
      panel.querySelector('p').textContent = 'Copied'
    } catch {
      text.select()
      panel.querySelector('p').textContent = 'Select Copy to copy the draft.'
    }
  } else {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([text.value],{type:'text/plain'}))
    link.download = 'enquiry.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href),1000)
  }
}

function Academy({page, location}) {
  const {Page, title, parent} = page
  const [element,setElement] = useState(null)

  useLayoutEffect(() => {
    if (!element) return
    const original = document.title
    document.title = title + ' | iCost Academy'
    window.scrollTo(0,0)
    const nav = element.querySelector('nav')
    const menu = element.querySelector('.mobile-menu')
    const drops = element.querySelectorAll('.nav-drop')
    for (const link of nav.querySelectorAll('a')) {
      const current = link.pathname === location.pathname
      link.classList.toggle('active', current || link.pathname === parent)
      if (current) link.setAttribute('aria-current','page')
    }
    function close() {
      drops.forEach(drop => {
        drop.classList.remove('open')
        drop.querySelector('button').setAttribute('aria-expanded','false')
      })
    }
    function click(event) {
      const target = event.composedPath()[0]
      const drop = target.closest?.('.drop-toggle')?.parentElement
      const open = drop && !drop.classList.contains('open')
      close()
      if (open) {
        drop.classList.add('open')
        drop.querySelector('button').setAttribute('aria-expanded','true')
      }
      if (menu.contains(target)) {
        menu.setAttribute('aria-expanded',String(nav.classList.toggle('mobile-open')))
      }
    }
    function escape(event) {
      if (event.key !== 'Escape') return
      close()
      nav.classList.remove('mobile-open')
      menu.setAttribute('aria-expanded','false')
    }
    document.addEventListener('click',click)
    document.addEventListener('keydown',escape)
    return () => {
      document.title = original
      document.removeEventListener('click',click)
      document.removeEventListener('keydown',escape)
    }
  },[element,location,parent,title])

  function search(event) {
    if (event.target.id !== 'article-search') return
    const query = event.target.value.trim().toLowerCase()
    let matches = 0
    element.querySelectorAll('.searchable').forEach(card => {
      card.hidden = !card.textContent.toLowerCase().includes(query)
      if (!card.hidden) matches++
    })
    element.querySelector('#article-empty').hidden = matches > 0
  }

  return <div className="academy" ref={setElement} onClick={draftAction} onInput={search}>
    <button className="skip-link" onClick={() => {
      const main = element.querySelector('main')
      main.tabIndex = -1
      main.focus()
      main.scrollIntoView()
    }}>Skip to content</button>
    <Header />
    <Page send={send} category={location.state?.category} />
    <Footer />
  </div>
}

// Isolate the client stylesheet from global dashboard and legacy page rules.
export default function Site72(props) {
  const [root,setRoot] = useState(null)
  return <div ref={node => {
    if (node && !node.shadowRoot) setRoot(node.attachShadow({mode:'open'}))
  }}>
    {root && createPortal(<>
      <style>{css + ':host{display:block;text-align:left} [hidden]{display:none!important}'}</style>
      <Academy key={props.location.key} {...props}/>
    </>,root)}
  </div>
}
