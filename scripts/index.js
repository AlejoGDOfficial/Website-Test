const platform = navigator.userAgentData?.platform ?? 'Windows'

const platforms = {
    Linux: 'Linux',
    Android: 'Android',
    macOS: 'MacOS'
}

document.getElementById('platformSelect').value = platforms[platform] ?? 'Windows'