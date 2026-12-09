# language: pt

Funcionalidade: Acesso de usuário externo

  Contexto:
    Validação dos cenários e campos obrigatórios
  
  Esquema do Cenário: Validar: <caso>
    Dado eu acesso o sistema com a visualização "web"
    E realizo login no sistema CDEP com perfil "Externo"
    Então o sistema valida o "<campo>" no acesso

    Exemplos:
      | campo | caso              |
      | login | Login com sucesso |

  Esquema do Cenário: Validar: <caso>
    Dado eu acesso o sistema CDEP
    Quando clico em entrar na tela de login
    Então o sistema valida "<campo>" como obrigatório no acesso

    Exemplos:
      | campo         | caso                       |
      | login         | Campo de login obrigatório |
      | senha_externo | Campo de senha obrigatório |

  Esquema do Cenário: Validar: <caso>
    Dado eu acesso o sistema CDEP
    Quando clico em entrar na tela de login
    Então o sistema valida a quantidade "<campo>" de caracteres com o valor "<dado>" no acesso

    Exemplos:
      | dado | campo | caso                            |
      | 1234 | login | mínimo de 5 caracteres no login |
      | 123  | senha | mínimo de 4 caracteres na senha |
      | 1    | login | login com 1 caractere           |
      | 123  | login | login com 3 caracteres          |
      | 1    | senha | senha com 1 caractere           |
      | 12   | senha | senha com 2 caracteres          |

  Esquema do Cenário: Validar: <caso>
    Dado eu acesso o sistema CDEP
    Quando clico em entrar na tela de login
    Então o sistema valida "<campo>" inválido "<dado>" no acesso

    Exemplos:
      | dado  | campo   | caso                           |
      | 12345 | login   | Usuário inválido               |
      | 1234  | senha   | Senha inválida                 |
      | abcde | login   | Usuário inválido com letras    |
      | @#$%& | login   | Usuário inválido com especiais |
      | abcd  | senha   | Senha inválida com letras      |