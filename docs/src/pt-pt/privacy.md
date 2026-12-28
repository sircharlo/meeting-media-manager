# Política de privacidade {#privacy-policy}

Data de entrada em vigor: 26 de dezembro de 2026

O Meeting Media Manager (M³) é uma aplicação gratuita e de código aberto, feita por voluntários. Esta política explica que dados o M³ trata e para onde vão. Aplica-se a todas as versões do M³: os instaladores e a versão portátil deste site, e as versões da Microsoft Store e da Snap Store.

**Em resumo:** o M³ não tem contas, nem anúncios, nem rastreadores de publicidade ou de marketing. As suas definições e a sua multimédia ficam no seu computador. Para encontrar e corrigir problemas, o M³ envia aos seus programadores dados de diagnóstico: relatórios de erros e informações sobre cada sessão e sobre a rapidez com que o M³ funciona. O M³ faz todos os possíveis para deixar de fora o que o poderia identificar a si ou à sua congregação, e o seu endereço IP não é guardado.

## O que fica no seu computador {#on-your-computer}

O M³ guarda o seguinte na respetiva pasta de dados, no seu computador:

- as definições de cada congregação ou grupo, como o nome, o horário das reuniões, a língua e as integrações;
- a multimédia e as publicações que descarrega, e a multimédia que adicionar;
- a palavra-passe do OBS Studio, se o utilizar. O M³ encripta-a com o armazenamento de palavras-passe do seu sistema operativo, quando este está disponível; quando não está, o M³ guarda-a como texto simples e avisa-o disso;
- as definições da sua integração com o Zoom, se a utilizar;
- um registo do que o M³ fez nas últimas 5 sessões, para os pacotes de depuração (ver abaixo). O M³ deixa de fora desse registo os nomes das suas pastas e ficheiros, os endereços web que o próprio M³ não utiliza, e o nome do seu computador e o seu nome de utilizador.

Os relatórios de erros incluem algumas destas definições (ver abaixo), mas nunca as que o poderiam identificar a si ou à sua congregação.

Se mostrar a imagem de uma câmara na janela de multimédia (uma opção para congregações de língua gestual), esta é apenas mostrada: o M³ não a grava, não a guarda nem a envia. A pré-visualização da janela de multimédia que o M³ lhe mostra é capturada no seu computador e também não é guardada nem enviada.

Pode apagar tudo isto a qualquer momento: basta apagar a pasta de dados do M³. No Windows, desinstalar o M³ também a apaga. A versão da Snap Store mantém-na quando a desinstala, a menos que peça o contrário (`snap remove --purge`).

## Dados de diagnóstico {#error-reports}

O M³ envia dados de diagnóstico para o [Sentry](https://sentry.io), o serviço que os seus programadores utilizam para encontrar e corrigir erros.

**Relatórios de erros**, quando algo corre mal no M³. Um relatório pode conter:

- o erro e o ponto do código do M³ em que ocorreu;
- a versão do M³ e a forma como o instalou, o seu sistema operativo e a respetiva versão, a sua língua e o fuso horário, e informações básicas sobre o seu hardware, como a placa gráfica;
- os passos que levaram ao erro, como as páginas abertas no M³ e os ficheiros que estava a descarregar;
- o estado do M³ nesse momento: as definições e o que estava a fazer, como a multimédia em reprodução ou a reunião que estava a preparar;
- quando uma parte do M³ falha, um relatório de falha dessa parte, que pode incluir um excerto da respetiva memória no momento da falha.

**Informações da sessão**, sempre que o M³ é executado: quando foi iniciado e se terminou normalmente ou falhou, com a versão do M³ e o seu sistema operativo.

**Informações de desempenho**, em todas as sessões: quanto tempo as páginas do M³ demoram a abrir e quanto tempo demoram os seus pedidos aos servidores abaixo, com os respetivos endereços.

**Pacotes de depuração**, apenas quando envia um, com **Enviar um pacote de depuração** na janela Sobre do M³. Um pacote pode conter informações sobre o seu sistema, os respetivos ecrãs e gráficos, o registo das últimas 5 sessões do M³, as definições e o que o M³ estava a fazer; pode escolher quais destes elementos enviar, e o M³ mostra-lhe exatamente o que cada um contém antes de enviar o pacote. Além do que está indicado abaixo, o M³ deixa de fora de um pacote aquilo a que deu nome ou que escreveu no M³: os nomes das secções personalizadas, dos divisores e dos itens das listas de verificação, os títulos da multimédia que adiciona, as suas notas, os nomes dos dispositivos emparelhados e os nomes das cenas do OBS Studio, que passam a ser "scene 1", "scene 2" e assim por diante. Cada pacote recebe um código curto, que pode indicar quando comunicar um problema, para que os programadores o possam encontrar. Só os responsáveis pela manutenção do M³ o podem ver: não é publicado em nenhum local público.

### O que o M³ deixa de fora {#left-out}

Antes de enviar os dados de diagnóstico, o M³ remove o que o poderia identificar a si ou à sua congregação:

- o nome da congregação, o ID da sua reunião do Zoom e os nomes dos participantes do Zoom;
- o PIN das definições e a palavra-passe do OBS Studio;
- os nomes das pastas e dos ficheiros do seu computador: de uma pasta, resta apenas a unidade ou a pasta de nível superior e, de um ficheiro, o tipo;
- as notas que adiciona aos itens multimédia;
- o endereço na definição "Endereço do site", quando não é o predefinido;
- o seu nome de utilizador, nos caminhos das pastas dos relatórios.

Há uma exceção. Quando algo corre mal com o Zoom, um relatório também pode indicar o que o Zoom mostrava no ecrã, como as suas janelas e os nomes dos seus botões, para que o problema possa ser compreendido. O M³ faz todos os possíveis para deixar de fora tudo o que possa identificar alguém nessa parte: deixa de fora o que o Zoom apresenta em listas, como os participantes, as mensagens do chat e as janelas disponíveis para partilha, e oculta os números longos, como os IDs de reunião, as senhas e os números de telefone. O Zoom também pode mostrar um nome noutros sítios, como num aviso de que alguém levantou a mão, por isso o M³ não pode garantir que nenhum nome seja alguma vez incluído nessa parte de um relatório.

Os dados não contêm nenhum nome, endereço de e-mail ou conta, uma vez que o M³ não tem nada disso. O M³ pede ao Sentry que não registe o seu endereço IP, e o Sentry está configurado para não o guardar.

Os responsáveis pela manutenção do M³ utilizam estes dados apenas para encontrar e corrigir problemas. O Sentry guarda-os nos Estados Unidos e apaga-os ao fim de um tempo limitado. A [política de privacidade do Sentry](https://sentry.io/privacy/) explica como os trata.

## Servidores a que o M³ se liga {#connections}

Para fazer o seu trabalho, o M³ liga-se aos servidores abaixo. Como acontece com qualquer site que visite, estes servidores podem ver o endereço IP do seu computador.

- **O site oficial das Testemunhas de Jeová** e os respetivos servidores de download, para descarregar a multimédia e as publicações das reuniões, e as respetivas informações. A política de privacidade do próprio site aplica-se ao que este recebe.
- **GitHub**, onde o M³ é publicado, para procurar e descarregar atualizações do M³, para mostrar as suas novidades e os anúncios dos programadores, e para saber a data do Memorial. Já as versões da Microsoft Store e da Snap Store recebem as atualizações da respetiva loja.
- **jsDelivr**, para descarregar os tipos de letra de que algumas línguas precisam e o componente que o M³ utiliza para ler ficheiros PDF.
- **Apple, Cloudflare, icanhazip.com e ipify.org**, para verificar se o seu computador está ligado à Internet.
- **Cloudflare, ou Apple se não for possível aceder à Cloudflare**, para obter a hora certa, caso o relógio do seu computador esteja errado. Pode desativar isto nas definições do M³.
- **ip-api.com**, apenas quando um download falha, para saber em que país está o seu computador. Isto ajuda o M³ a distinguir um problema esperado de um erro.
- **Sentry**, para enviar os dados de diagnóstico descritos acima.

Se os utilizar, o M³ também funciona com os seguintes, no seu computador ou na sua rede local:

- **Zoom:** o M³ controla a aplicação Zoom no seu computador. O próprio M³ não envia nada para os servidores do Zoom.
- **OBS Studio:** o M³ liga-se ao OBS Studio no seu computador.
- **A vista remota:** o M³ executa um pequeno servidor web na sua rede local, para que um tablet ou telemóvel que emparelhou com ele possa mostrar o temporizador da reunião, a contagem decrescente para a reunião, as mãos levantadas no Zoom e, se a ativar, a imagem ou o vídeo que a janela de multimédia mostra (apenas esse ficheiro, apenas aos dispositivos emparelhados e apenas enquanto é mostrado). Os dispositivos emparelhados ficam guardados apenas no seu computador.

Quando mostra o site oficial das Testemunhas de Jeová na janela do site do M³, este funciona como num navegador de Internet.

## Lojas de aplicações {#stores}

Se instalar o M³ a partir da Microsoft Store ou da Snap Store, essa loja trata da instalação e das atualizações do M³, de acordo com a sua própria política de privacidade. O próprio M³ funciona da mesma forma em todas as versões.

## Alterações a esta política {#changes}

Se o M³ passar a tratar os dados de outra forma, esta página será atualizada, com uma nova data no topo. O histórico desta página está no [GitHub](https://github.com/sircharlo/meeting-media-manager/commits/master/docs/src/en/privacy.md).

## Perguntas {#questions}

Se tiver alguma pergunta sobre esta política ou sobre os seus dados, [abra um issue no GitHub](https://github.com/sircharlo/meeting-media-manager/issues).
