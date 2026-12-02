# Leonida Livre

Guia de fã de GTA VI em português com mapa interativo, senhas dos cofres, roteiros de easter eggs, armas lendárias e veículos. O progresso fica salvo no navegador ou no app para Windows.

- [Abrir o Leonida Livre](https://m4l1gn0br.github.io/leonida-livre/)
- [Baixar para Windows x64](https://github.com/M4L1GN0BR/leonida-livre/releases/latest/download/Leonida-Livre-Windows-x64.exe)

## Desenvolvimento

O GitHub Pages publica a pasta `docs` da branch `main`. A interface e as imagens dessa pasta também são usadas no app para Windows.

Para abrir o site localmente, rode `python -m http.server 8000 --directory docs` na raiz e acesse `http://localhost:8000/`.

`node LeonidaLivre/build-data.cjs` atualiza `docs/locais.js` e `docs/mapa-pontos.js` com os dados em `data` e as fichas em `LeonidaLivre`. O script também aceita o caminho de outro arquivo `locations.json`.

Para regerar os blocos em alta resolução do mapa, instale o Pillow e rode `python LeonidaLivre/build-map-tiles.py caminho/Leonida_Map_Poster_Printable.zip` com o [mapa para impressão da Rockstar](https://www.rockstargames.com/VI/media/artwork-wallpapers).

Para compilar o app, extraia o pacote NuGet `Microsoft.Web.WebView2` em uma pasta local e rode este comando no Windows.

```powershell
./LeonidaLivre/build-windows.ps1 -WebViewPackage ./webview2 -OutputDirectory ./Entrega -BuildDirectory ./build/windows
```

## Atualizações do app para Windows

Quando uma versão estiver pronta, crie uma tag `vAAAA.MM.DD` no commit publicado e envie a tag ao GitHub. Para uma segunda versão na mesma data, use `vAAAA.MM.DD.1` e aumente o último número nos lançamentos seguintes.

```powershell
git tag v2026.12.02
git push origin v2026.12.02
```

O GitHub Actions compila o executável do commit marcado e o publica no GitHub Releases. Ao abrir o Leonida Livre com internet, o app consulta a versão publicada e exibe **Baixar atualização** quando houver uma mais nova. Depois de baixar, abra o novo `.exe`. O progresso do app usa o mesmo perfil do Windows entre versões.

## Créditos

Arte do mapa e imagens do jogo © Rockstar Games. As coordenadas e os dados de referência foram adaptados do [Open GTA 6 Map de fbritoferreira](https://github.com/fbritoferreira/gta6), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). As fichas exibem os créditos e links de cada fonte. O [Leaflet](https://leafletjs.com/) é distribuído com sua licença em `docs/vendor/leaflet/LICENSE`.

As classes dos carros e utilitários em `LeonidaLivre/classes-veiculos.json` foram conferidas nos catálogos do [GTABase](https://www.gtabase.com/gta-6/vehicles/) e do [GTADb](https://gtadb.io/gta-6/vehicles).
