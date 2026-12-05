[CmdletBinding()]
param(
    [string]$SetupPath,
    [string]$ZipPath,
    [string]$Version = '8.0'
)

$ErrorActionPreference = 'Stop'
$websiteRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$downloadDirectory = Join-Path $websiteRoot 'downloads'
$setupTarget = Join-Path $downloadDirectory 'Ghost_Eye-setup.exe'
$zipTarget = Join-Path $downloadDirectory 'Ghost_Eye-Release.zip'

if (-not $SetupPath) {
    $SetupPath = Join-Path (Split-Path -Parent $websiteRoot) 'RELEASE\Ghost_Eye-setup.exe'
}
if (-not $ZipPath) {
    $ZipPath = $zipTarget
}
if (-not (Test-Path -LiteralPath $SetupPath -PathType Leaf)) {
    throw "Setup installer not found: $SetupPath"
}
if (-not (Test-Path -LiteralPath $ZipPath -PathType Leaf)) {
    throw "Release ZIP not found: $ZipPath"
}

if ([IO.Path]::GetFullPath($SetupPath) -ne [IO.Path]::GetFullPath($setupTarget)) {
    Copy-Item -LiteralPath $SetupPath -Destination $setupTarget -Force
}
if ([IO.Path]::GetFullPath($ZipPath) -ne [IO.Path]::GetFullPath($zipTarget)) {
    Copy-Item -LiteralPath $ZipPath -Destination $zipTarget -Force
}

$signature = Get-AuthenticodeSignature -LiteralPath $setupTarget
$signer = if ($signature.Status -eq [System.Management.Automation.SignatureStatus]::Valid) {
    $signature.SignerCertificate.Subject
} else {
    $null
}
$files = @(
    foreach ($file in @(
        [PSCustomObject]@{ Name = 'Ghost_Eye-setup.exe'; Path = $setupTarget; Signature = $signature.Status.ToString(); Signer = $signer }
        [PSCustomObject]@{ Name = 'Ghost_Eye-Release.zip'; Path = $zipTarget; Signature = 'NotApplicable'; Signer = $null }
    )) {
        $item = Get-Item -LiteralPath $file.Path
        $hash = (Get-FileHash -LiteralPath $file.Path -Algorithm SHA256).Hash
        [PSCustomObject]@{
            name = $file.Name
            bytes = $item.Length
            sizeMB = ($item.Length / 1000000).ToString('0.00', [Globalization.CultureInfo]::InvariantCulture)
            sha256 = $hash
            authenticodeStatus = $file.Signature
            signer = $file.Signer
        }
    }
)

$metadata = [PSCustomObject]@{
    version = $Version
    generatedUtc = [DateTime]::UtcNow.ToString('o')
    files = $files
}
$metadataPath = Join-Path $downloadDirectory 'release-info.json'
$metadata | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath $metadataPath -Encoding UTF8
Write-Host "Release files copied and metadata written to $metadataPath"
