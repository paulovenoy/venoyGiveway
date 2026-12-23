<div align="center">

# venoyGiveway

Um sorteio ao vivo em três abas do navegador.

<img src="public/assets/images/preview-banner.svg" alt="Tela do sorteio" width="850" />

</div>

## Teste uma rodada

Com Node.js e npm instalados, rode

```sh
git clone https://github.com/paulovenoy/venoyGiveway.git
cd venoyGiveway
npm ci
node server.js
```

1. Abra o [painel](http://localhost:3000/admin) primeiro.
2. Abra a [página de participação](http://localhost:3000/) em duas abas. Acompanhe a contagem no painel.
3. Faça o sorteio. Compare o código da aba vencedora com o mostrado no painel.

## Quem entra no sorteio?

O [servidor](server.js) escolhe uma conexão WebSocket ativa entre as que não se identificaram como administrador. Duas abas da mesma pessoa valem duas entradas. Fechar uma aba retira aquela entrada da rodada.

| Componente | Função |
| :--- | :--- |
| [Painel](public/js/admin.js) | Gera o código e pede o sorteio |
| [Cliente](public/js/client.js) | Recebe o resultado da rodada |
| [Configuração](public/js/config.js) | Define o endereço WebSocket, por padrão `ws://localhost:3000` |

Se mudar a porta do servidor, ajuste também `WS_URL`. Mantenha a demonstração em ambiente isolado. O servidor aceita ações administrativas sem autenticação e não verifica a identidade de cada participante.

Crédito do [pacote original](package.json) · Gabriel Froes
