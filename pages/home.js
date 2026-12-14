const platform = navigator.userAgentData?.platform ?? 'Windows'

const platforms = {
    Linux: 'Linux',
    Android: 'Android',
    macOS: 'MacOS'
}

const downloads = {
    Windows: 'Windows',
    Linux: 'Linux',
    Android: 'Android',
    MacOS: 'MacOS',
    'MacOS x64': 'MacOS%20x64',
    'Windows x32': 'Windows%20x32',
    'Nintendo Switch': 'Switch'
}

export function init() {
    const select = document.getElementById('platformSelect')

    select.value = platforms[platform] ?? 'Windows'

    const button = document.getElementById('download')

    button.addEventListener('click', () => {
        const url = downloads[select.value]

        if (url)
            window.location.href = 'https://nightly.link/ALE-Psych-Crew/ALE-Psych/workflows/builds.yaml/main/' + url + '%20Build.zip'
    })
}