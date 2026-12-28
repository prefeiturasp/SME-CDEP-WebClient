# language: pt

Funcionalidade: API - Acervo Audiovisual

  Cenário: Criar cadastro de acervo audiovisual
    Dado que possuo um token de acesso
    Quando envio uma requisição POST acervoaudiovisual
    Então retorna o status 200 criando acervoaudiovisual

  Cenário: Não criar acervo audiovisual sem título
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoaudiovisual sem título
    Então retorna o status 422 não criando acervoaudiovisual sem título

  Cenário: Não criar acervo audiovisual sem ano
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoaudiovisual sem ano
    Então retorna o status 422 não criando acervoaudiovisual sem ano

  Cenário: Não criar acervo audiovisual sem suporte
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoaudiovisual sem suporte
    Então retorna o status 422 não criando acervoaudiovisual sem suporte

  Cenário: Não criar acervo audiovisual com tombo duplicado
    Dado que possuo um token de acesso
    Quando envio a requisição POST acervoaudiovisual com tombo duplicado
    Então retorna o status 601 não criando acervoaudiovisual com tombo duplicado

  Cenário: Não criar acervo audiovisual sem autenticação
    Dado que não possuo um token de acesso
    Quando tento a requisição POST acervoaudiovisual
    Então retorna o status 401 sem criar acervoaudiovisual

  Cenário: Retornar acervo audiovisual por id
    Dado que possuo um token de acesso
    Quando envio uma requisição GET com id acervoaudiovisual
    Então retorna o status 200 do id acervoaudiovisual

  Cenário: Não retornar acervo audiovisual com id inválido
    Dado que possuo um token de acesso
    Quando envio a requisição GET com id inválido acervoaudiovisual
    Então retorna o status 422 sem id válido acervoaudiovisual

  Cenário: Não retornar acervo audiovisual por id sem autenticação
    Dado que não possuo um token de acesso
    Quando tento a requisição GET com id acervoaudiovisual
    Então retorna o status 401 sem id acervoaudiovisual

  Cenário: Alterar o acervo audiovisual
    Dado que possuo um token de acesso
    Quando envio uma requisição PUT acervoaudiovisual
    Então retorna o status 200 alterando acervoaudiovisual

  Cenário: Não alterar acervo audiovisual sem id
    Dado que possuo um token de acesso
    Quando envio uma requisição PUT acervoaudiovisual sem id
    Então retorna o status 422 não alterando acervoaudiovisual sem id

  Cenário: Não alterar acervo audiovisual sem título
    Dado que possuo um token de acesso
    Quando envio uma requisição PUT acervoaudiovisual sem título
    Então retorna o status 422 não alterando acervoaudiovisual sem título

  Cenário: Não alterar acervo audiovisual sem autenticação
    Dado que não possuo um token de acesso
    Quando tento a requisição PUT acervoaudiovisual
    Então retorna o status 401 sem alterar acervoaudiovisual

  Cenário: Não deletar acervo audiovisual sem autenticação
    Dado que não possuo um token de acesso
    Quando tento a requisição DELETE acervoaudiovisual
    Então retorna o status 401 sem deletar acervoaudiovisual

  Cenário: Não deletar acervo audiovisual sem id
    Dado que possuo um token de acesso
    Quando envio uma requisição DELETE acervoaudiovisual sem id
    Então retorna o status 405 não deletando acervoaudiovisual sem id

  Cenário: Não deletar acervo audiovisual com id inválido
    Dado que possuo um token de acesso
    Quando envio a requisição DELETE com id inválido acervoaudiovisual
    Então retorna o status 422 não deletando acervoaudiovisual com id inválido

  Cenário: Deletar o acervo audiovisual
    Dado que possuo um token de acesso
    Quando envio uma requisição DELETE acervoaudiovisual
    Então retorna o status 200 excluindo acervoaudiovisual
