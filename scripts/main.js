let overlay = document.getElementById('overlay')

var sidebarStack = []

function toggleSidebar() {
    overlay.classList.toggle('active')

    sidebarStack[sidebarStack.length - 1].classList.toggle('active')
}

function hideSidebar() {
    toggleSidebar()

    sidebarStack.pop()
}

document.querySelectorAll('.clickable').forEach(element => {
    let sidebarID = element.getAttribute('sidebar')

    let sidebar = null

    if (sidebarID != null) {
        sidebar = document.getElementById(sidebarID)

        if (sidebar != null) {
            let cls = document.getElementById(sidebarID + '_close-btn')

            if (cls != null) {
                cls.addEventListener('click', hideSidebar)
            }
        }
    }

    element.addEventListener('click', () => {
        if (sidebar != null) {
            sidebarStack.push(sidebar)

            toggleSidebar();
        }
    });
});

overlay.addEventListener('click', hideSidebar)