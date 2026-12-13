# 🏔️ Na horách

Malá rozhodovací hra na mobil. Zuzana, její kluk Maty a kamarád Milan jedou na tři dny na hory: lyže, běžky, bufet, hospoda, pivíčko, malé sladké nápoje – a jedno prkno, na které by Zuzana neměla lézt.

**Hrát:** https://picicka.github.io/nahorach/

## Jak se hraje

- Kartu švihni doleva, nebo doprava (případně ťukni na tlačítko, na počítači šipky).
- 💪 kondice, 😄 nálada a 💰 prachy nesmí spadnout na nulu.
- 🍺 hladinka nesmí přetéct.
- Snowboard končí rozstříštěnou zlomeninou levé ruky. Vždycky. Ale sněží dál, sluníčko svítí a pije se pravou.

## Vývoj

Čistý statický web bez buildu – stačí otevřít `index.html`.

- `cards.js` – texty karet a jejich dopady
- `engine.js` – herní logika bez DOM
- `ui.js`, `style.css` – rozhraní
- `node sim.js` – simulace tisíců her pro kontrolu vyváženosti
