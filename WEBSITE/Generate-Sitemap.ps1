[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [string]$SiteUrl
)

$ErrorActionPreference = 'Stop'
$baseUri = [Uri]($SiteUrl.TrimEnd('/') + '/')
if (-not $baseUri.IsAbsoluteUri -or $baseUri.Scheme -notin @('http', 'https') -or $baseUri.Query -or $baseUri.Fragment) {
    throw 'SiteUrl must be the public absolute http or https base URL without a query or fragment, such as https://example.com/.'
}

$websiteRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$relativePaths = @(
    '',
    'Pages/privacy.html',
    'Pages/license.html',
    'Pages/disclaimer.html',
    'Pages/what-changes.html',
    'Pages/restore-backup.html',
    'Pages/security.html',
    'Pages/download-verification.html',
    'Pages/installation.html'
)
$pages = @(
    [PSCustomObject]@{ File = 'index.html'; Url = '' }
    foreach ($path in $relativePaths | Where-Object { $_ }) {
        [PSCustomObject]@{ File = $path; Url = $path }
    }
)
$utf8WithoutBom = New-Object System.Text.UTF8Encoding($false)
foreach ($page in $pages) {
    $htmlPath = Join-Path $websiteRoot $page.File
    $pageUrl = [Uri]::new($baseUri, $page.Url).AbsoluteUri
    $html = [IO.File]::ReadAllText($htmlPath)
    $html = [Regex]::Replace($html, '(<link\s+rel="canonical"\s+href=")[^"]*(")', ('$1' + $pageUrl + '$2'))
    $html = [Regex]::Replace($html, '(<meta\s+property="og:url"\s+content=")[^"]*(")', ('$1' + $pageUrl + '$2'))
    [IO.File]::WriteAllText($htmlPath, $html, $utf8WithoutBom)
}
$urlEntries = foreach ($path in $relativePaths) {
    $absoluteUrl = [Uri]::new($baseUri, $path).AbsoluteUri
    '  <url><loc>{0}</loc></url>' -f [System.Security.SecurityElement]::Escape($absoluteUrl)
}
$sitemapLines = @(
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
)
$sitemapLines += $urlEntries
$sitemapLines += '</urlset>'
$sitemap = $sitemapLines -join [Environment]::NewLine
$sitemap | Set-Content -LiteralPath (Join-Path $websiteRoot 'sitemap.xml') -Encoding UTF8

$robots = @(
    'User-agent: *',
    'Allow: /',
    "Sitemap: $($baseUri.AbsoluteUri)sitemap.xml"
) -join [Environment]::NewLine
$robots | Set-Content -LiteralPath (Join-Path $websiteRoot 'robots.txt') -Encoding UTF8
Write-Host "Sitemap and robots.txt generated for $($baseUri.AbsoluteUri)"
