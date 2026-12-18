# language: pt

Funcionalidade: Cadastro de Assunto

  Contexto:
    Dado eu acesso o sistema com a visualização "web"
    E realizo login no sistema CDEP com perfil "Admin"    

  Esquema do Cenário: Validar: <caso>
    E acesso a tela Assunto
    Quando crio cadastro de assunto "<tipo>"
    Então o sistema salva o assunto

    Exemplos:
      | tipo    | caso                           |
      | acervo  | Assunto cadastrado com sucesso |

  Esquema do Cenário: Validar: <caso>
    E acesso a tela Assunto
    Quando crio cadastro de assunto "<tipo>"
    E tento cadastro o mesmo nome no assunto
    Então o sistema não permite salvar o assunto duplicado

    Exemplos:
      | tipo    | caso                            |
      | acervo  | Não permitir registro duplicado |

  Esquema do Cenário: Validar: <caso>
    E acesso a tela Assunto
    Quando clico em novo cadastro de assunto "<tipo>"
    E tento salvar sem nome do assunto
    Então o sistema não permite salvar sem título do assunto

    Exemplos:
      | tipo    | caso                            |
      | acervo  | Título do assunto é obrigatório |

  Esquema do Cenário: Validar: <caso>
    E acesso a tela Assunto
    Quando clico em novo cadastro de assunto "<tipo>"
    E tento salvar o assunto com o nome apenas com espaços
    Então o sistema não permite salvar o assunto com nome em branco

    Exemplos:
      | tipo    | caso                                   |
      | acervo  | Nome do assunto apenas com espaços     |

  Esquema do Cenário: Validar: <caso>
    E acesso a tela Assunto
    Quando clico em novo cadastro de assunto "<tipo>"
    E cancelo o cadastro do assunto após preencher o nome
    Então o sistema mantém o assunto preenchido na tela

    Exemplos:
      | tipo    | caso                                       |
      | acervo  | Cancelar cadastro exibe confirmação        |

