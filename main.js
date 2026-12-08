
let page

async function loadPage(id = location.hash.slice(1) || 'home') {
    page?.destroy?.()
    page?.style?.remove()

    const res = await fetch('pages/' + id + '.html')

    if (!res.ok)
        throw new Error('Page not found: ' + id)

    const html = new DOMParser().parseFromString(await res.text(), 'text/html')

    document.title = 'ALE Psych ' + (html.title === null ? '' : ' | ' + html.title)

    document.getElementById('PAGE').innerHTML = html.body.innerHTML

    page = {}

    const css = await fetch('./pages/' + id + '.css')

    if (css.ok) {
        page.style = document.createElement('link')
        page.style.rel = 'stylesheet'
        page.style.href = './pages/' + id + '.css'
        document.head.appendChild(page.style)
    }

    try {
        const script = await import('./pages/' + id + '.js')

        page.init = script.init
        page.destroy = script.destroy

        page.init?.()
    } catch (_) { }
}

function navigate(id) {
    location.hash = id
}

window.addEventListener('hashchange', () => loadPage())

loadPage()
