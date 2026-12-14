# Composes public/og-image.png from the sharp-generated background and portrait.
# Invoked by scripts/optimize-images.mjs (Windows only).
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$basePath = Join-Path $root "seo\og-base.png"
$portraitPath = Join-Path $root "seo\og-portrait.png"
$outPath = Join-Path $root "public\og-image.png"

$base = [System.Drawing.Bitmap]::FromFile($basePath)
$graphics = [System.Drawing.Graphics]::FromImage($base)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

$portrait = [System.Drawing.Bitmap]::FromFile($portraitPath)
$graphics.DrawImage($portrait, 650, 140, 350, 350)

function Draw-Text {
    param (
        [string]$Text,
        [int]$X,
        [int]$Y,
        [int]$Size,
        [System.Drawing.FontStyle]$Style,
        [string]$Color
    )

    $font = New-Object System.Drawing.Font(
        "Segoe UI",
        $Size,
        $Style,
        [System.Drawing.GraphicsUnit]::Pixel
    )
    $brush = New-Object System.Drawing.SolidBrush(
        [System.Drawing.ColorTranslator]::FromHtml($Color)
    )
    $graphics.DrawString($Text, $font, $brush, [single]$X, [single]$Y)
    $brush.Dispose()
    $font.Dispose()
}

Draw-Text "PORTFOLIO" 174 148 22 ([System.Drawing.FontStyle]::Bold) "#C9A58B"
Draw-Text "Yaser Mortaza" 86 208 78 ([System.Drawing.FontStyle]::Bold) "#F6F1EC"
Draw-Text "Front-End Developer" 90 322 38 ([System.Drawing.FontStyle]::Regular) "#E2C9B6"
Draw-Text "React.js  ·  JavaScript  ·  Tailwind CSS" 92 384 24 ([System.Drawing.FontStyle]::Regular) "#B9AB9F"
Draw-Text "Kabul, Afghanistan  ·  Building digital experiences that matter" 92 528 22 ([System.Drawing.FontStyle]::Regular) "#9D9086"

$base.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

$portrait.Dispose()
$graphics.Dispose()
$base.Dispose()

Write-Output "Wrote public/og-image.png"
