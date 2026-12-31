<div align="center">

# venoyGiveway

**Uma experiência de sorteio em tempo real via WebSocket.**

![Node.js](https://img.shields.io/badge/Node.js-4169E1?style=flat-square) ![Express](https://img.shields.io/badge/Express-111827?style=flat-square) ![WebSocket](https://img.shields.io/badge/WebSocket-4169E1?style=flat-square) ![Demonstração local](https://img.shields.io/badge/Demonstra%C3%A7%C3%A3o%20local-111827?style=flat-square)

Um sorteio ao vivo em três abas do navegador.

<img src="public/assets/images/preview-banner.svg" alt="Tela do sorteio" width="850" />

</div>

---

## Visão geral

Um protótipo com painel para o organizador e interface para participantes. Permite visualizar o fluxo de uma rodada em tempo real e aprender o papel da comunicação WebSocket.

| Recurso | Experiência |
| :--- | :--- |
| **Painel** | Interface do organizador. |
| **Participação** | Entra na rodada pela página web. |
| **Resultado** | Notificação da conexão sorteada. |

> Demonstração local: não use para sorteios oficiais ou com dados reais sem autenticação, verificação de identidade e mecanismos apropriados de auditoria.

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

---

<div align="center">

**VENOY STUDIO · PAULO VENOY**

[Perfil](https://github.com/paulovenoy) · [Venoy Studio](https://venoystudio.online/) · [Instagram](https://instagram.com/paulovenoy)

</div>
