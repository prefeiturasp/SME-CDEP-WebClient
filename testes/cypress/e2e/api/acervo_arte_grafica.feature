# language: pt

Funcionalidade: API - Acervo Arte Gráfica

  Cenário: Criar cadastro de acervo arte gráfica
    Dado que possuo um token de acesso
    Quando envio uma requisição POST acervoartegrafica
    Então retorna o status 200 criando acervoartegrafica

  Cenário: Não criar acervo arte gráfica sem título
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem título
    Então retorna o status 422 não criando acervoartegrafica sem título

  Cenário: Não criar acervo arte gráfica sem ano
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem ano
    Então retorna o status 422 não criando acervoartegrafica sem ano

  Cenário: Não criar acervo arte gráfica sem procedência
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem procedência
    Então retorna o status 422 não criando acervoartegrafica sem procedência

  Cenário: Não criar acervo arte gráfica sem conservação
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem conservação
    Então retorna o status 422 não criando acervoartegrafica sem conservação

  Cenário: Não criar acervo arte gráfica sem cromia
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem cromia
    Então retorna o status 422 não criando acervoartegrafica sem cromia

  Cenário: Não criar acervo arte gráfica sem suporte
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem suporte
    Então retorna o status 422 não criando acervoartegrafica sem suporte

  Cenário: Não criar acervo arte gráfica sem quantidade
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica sem quantidade
    Então retorna o status 422 não criando acervoartegrafica sem quantidade

  Cenário: Não criar acervo arte gráfica com tombo duplicado
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica com tombo duplicado
    Então retorna o status 601 não criando acervoartegrafica com tombo duplicado

  Cenário: Não criar acervo arte gráfica com largura inválida
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoartegrafica com largura inválida
    Então retorna o status 601 não criando acervoartegrafica com largura inválida

  Cenário: Não criar acervo arte gráfica sem autenticação
    Dado que não possuo um token de acesso
    Quando tento a requisição POST acervoartegrafica
    Então retorna o status 401 sem criar acervoartegrafica

  Cenário: Excluir o acervo arte gráfica criado na automação
    Dado que possuo um token de acesso
    Quando envio uma requisição DELETE para limpar acervoartegrafica
    Então retorna o status 200 limpando acervoartegrafica
