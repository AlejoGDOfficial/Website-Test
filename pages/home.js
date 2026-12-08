const platform = navigator.userAgentData?.platform ?? 'Windows'

const platforms = {
    Linux: 'Linux',
    Android: 'Android',
    macOS: 'MacOS'
}

export function init() {
    document.getElementById('platformSelect').value = platforms[platform] ?? 'Windows'
}