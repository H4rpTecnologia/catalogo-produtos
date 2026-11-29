# Gera js/imagens.js com todas as imagens da pasta "imagens" (ordem alfabética/natural).
# Uso:  .\gerar-lista.ps1
$raiz = $PSScriptRoot
$pasta = Join-Path $raiz "imagens"
if (-not (Test-Path $pasta)) { New-Item -ItemType Directory $pasta | Out-Null }

$extensoes = @(".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif")
$arquivos = Get-ChildItem $pasta -File -Recurse |
  Where-Object { $extensoes -contains $_.Extension.ToLower() } |
  Sort-Object { [regex]::Replace($_.FullName, '\d+', { $args[0].Value.PadLeft(10, '0') }) }

$max = 1000
if ($arquivos.Count -gt $max) {
  Write-Warning "Encontradas $($arquivos.Count) imagens; apenas as primeiras $max serao usadas (100 paginas x 10)."
  $arquivos = $arquivos | Select-Object -First $max
}

$linhas = $arquivos | ForEach-Object {
  $rel = $_.FullName.Substring($raiz.Length + 1).Replace('\', '/')
  $rel = ($rel -split '/' | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/'
  "  `"$rel`","
}

$conteudo = "// Gerado por gerar-lista.ps1 em $(Get-Date -Format 'yyyy-MM-dd HH:mm')`r`nwindow.IMAGENS = [`r`n" + ($linhas -join "`r`n") + "`r`n];`r`n"
[IO.File]::WriteAllText((Join-Path $raiz "js\imagens.js"), $conteudo, (New-Object Text.UTF8Encoding $false))
Write-Host "js/imagens.js atualizado com $($arquivos.Count) imagens ($([math]::Ceiling($arquivos.Count / 10)) paginas)."
