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

## Atualizações do guia e do app para Windows

Para publicar mapa, pontos, fotos e guias, envie uma tag `guia-v1-AAAA.MM.DD.N` no commit publicado. O GitHub empacota só a interface do guia. A partir da versão Windows `2026.12.02`, o app procura esses pacotes ao abrir com internet, verifica o arquivo e usa o conteúdo novo na próxima abertura. O guia disponível na máquina funciona offline e o progresso continua salvo no perfil local.

```powershell
git tag guia-v1-2026.12.02.2
git push origin guia-v1-2026.12.02.2
```

Para mudanças no programa do Windows, crie uma tag `vAAAA.MM.DD` no commit publicado e envie a tag ao GitHub. Para uma segunda versão na mesma data, use `vAAAA.MM.DD.1` e aumente o último número nos lançamentos seguintes.

```powershell
git tag v2026.12.02.1
git push origin v2026.12.02.1
```

O GitHub Actions compila o executável e o publica no GitHub Releases. O app mostra **Baixar atualização** quando houver um executável mais recente. Quem usa uma versão anterior à `2026.12.02` precisa baixar e abrir a nova versão uma vez para receber pacotes de conteúdo.

## Créditos

Arte do mapa e imagens do jogo © Rockstar Games. As coordenadas e os dados de referência foram adaptados do [Open GTA 6 Map de fbritoferreira](https://github.com/fbritoferreira/gta6), sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). As fichas exibem os créditos e links de cada fonte. O [Leaflet](https://leafletjs.com/) é distribuído com sua licença em `docs/vendor/leaflet/LICENSE`.

As classes dos carros e utilitários em `LeonidaLivre/classes-veiculos.json` foram conferidas nos catálogos do [GTABase](https://www.gtabase.com/gta-6/vehicles/) e do [GTADb](https://gtadb.io/gta-6/vehicles).

Os pontos extras e as capturas locais da atualização de 10 de dezembro usam o [snapshot do Open GTA 6 Map](https://github.com/fbritoferreira/gta6/commit/0ca313cea7669f199317cad818b9499f43aa8b26). Os registros de conteúdo dos SCOOPs ficam em `LeonidaLivre/exploracao.cjs` e as fichas indicam quando o conteúdo é variável ou ainda está a confirmar.
