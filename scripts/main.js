async function loadPage(id) {
    const res = await fetch('pages/' + id + '.html')

    document.getElementById('PAGE').innerHTML = await res.text()
}

loadPage('home')