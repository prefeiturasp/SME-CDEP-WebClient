import { Given, When, Then, Before } from 'cypress-cucumber-preprocessor/steps'

const Dado = Given
const Quando = When
const Então = Then

let token

Before(() => {
  cy.gerar_token().then((token_valido) => {
    token = token_valido
  })
})

const URL = '/api/v1/AcervoArteGrafica'

const gerarSufixo = () => {
  const agora = new Date()
  const ano = agora.getFullYear()
  const mes = String(agora.getMonth() + 1).padStart(2, '0')
  const dia = String(agora.getDate()).padStart(2, '0')
  const hora = String(agora.getHours()).padStart(2, '0')
  const minuto = String(agora.getMinutes()).padStart(2, '0')
  const segundo = String(agora.getSeconds()).padStart(2, '0')
  const milissegundo = String(agora.getMilliseconds()).padStart(3, '0')

  return `${ano}-${mes}-${dia}-${hora}-${minuto}-${segundo}-${milissegundo}`
}

// Ids de domínio obtidos da própria API para não depender de ids fixos do ambiente
let dominios
let codigoCriado

const obterPrimeiroId = (endpoint) => {
  return cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + endpoint,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).then((response) => {
    expect(response.status, `GET ${endpoint}`).to.eq(200)
    expect(response.body, `lista de ${endpoint}`).to.be.an('array').and.not.be.empty

    return response.body[0].id
  })
}

const montarPayload = () => {
  const sufixo = gerarSufixo()

  return {
    titulo: `teste-automacao-artegrafica-${sufixo}`,
    ano: '2024',
    procedencia: 'Teste automatizado',
    conservacaoId: dominios.conservacaoId,
    cromiaId: dominios.cromiaId,
    suporteId: dominios.suporteId,
    quantidade: 1,
    codigo: `AUTO-AG-${sufixo}`
  }
}

const enviarPost = (payload, authorization) => {
  return cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: authorization
    },
    body: payload,
    failOnStatusCode: false
  })
}

const validar422 = (mensagemEsperada) => {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include(mensagemEsperada)
  })
}

Dado('que possuo um token de acesso', function () {
  expect(Boolean(token), 'token de acesso foi informado').to.be.true

  if (!dominios) {
    obterPrimeiroId('/api/v1/Conservacao').then((conservacaoId) => {
      obterPrimeiroId('/api/v1/Cromia').then((cromiaId) => {
        obterPrimeiroId('/api/v1/Suporte').then((suporteId) => {
          dominios = { conservacaoId, cromiaId, suporteId }
        })
      })
    })
  }
})

Dado('que não possuo um token de acesso', function () {
  if (!dominios) {
    obterPrimeiroId('/api/v1/Conservacao').then((conservacaoId) => {
      obterPrimeiroId('/api/v1/Cromia').then((cromiaId) => {
        obterPrimeiroId('/api/v1/Suporte').then((suporteId) => {
          dominios = { conservacaoId, cromiaId, suporteId }
        })
      })
    })
  }
})

// Criar cadastro de acervo arte gráfica
Quando('envio uma requisição POST acervoartegrafica', function () {
  const payload = montarPayload()
  codigoCriado = payload.codigo

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 200 criando acervoartegrafica', function () {
  cy.get('@response').then((response) => {
    expect(response.status, JSON.stringify(response.body)).to.eq(200)

    const id = response.body

    cy.log(`acervoId criado: ${id}`)

    expect(id).to.be.a('number').and.to.be.greaterThan(0)

    this.idAcervoArteGrafica = id
  })
})

// Não criar acervo arte gráfica sem título
Quando('envio a requisição POST acervoartegrafica sem título', function () {
  const { titulo, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem título', function () {
  validar422('É necessário informar o título do acervo')
})

// Não criar acervo arte gráfica sem ano
Quando('envio a requisição POST acervoartegrafica sem ano', function () {
  const { ano, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem ano', function () {
  validar422('É necessário informar o ano do acervo')
})

// Não criar acervo arte gráfica sem procedência
Quando('envio a requisição POST acervoartegrafica sem procedência', function () {
  const { procedencia, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem procedência', function () {
  validar422('É necessário informar a procedência do acervo arte gráfica')
})

// Não criar acervo arte gráfica sem conservação
Quando('envio a requisição POST acervoartegrafica sem conservação', function () {
  const { conservacaoId, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem conservação', function () {
  validar422('O identificador da conservação do acervo arte gráfica deve ser maior que zero')
})

// Não criar acervo arte gráfica sem cromia
Quando('envio a requisição POST acervoartegrafica sem cromia', function () {
  const { cromiaId, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem cromia', function () {
  validar422('O identificador da cromia do acervo arte gráfica deve ser maior que zero')
})

// Não criar acervo arte gráfica sem suporte
Quando('envio a requisição POST acervoartegrafica sem suporte', function () {
  const { suporteId, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem suporte', function () {
  validar422('O identificador do suporte do acervo arte gráfica deve ser maior que zero')
})

// Não criar acervo arte gráfica sem quantidade
Quando('envio a requisição POST acervoartegrafica sem quantidade', function () {
  const { quantidade, ...payload } = montarPayload()

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 422 não criando acervoartegrafica sem quantidade', function () {
  validar422('A quantidade do acervo arte gráfica deve ser maior que zero')
})

// Não criar acervo arte gráfica com tombo duplicado
Quando('envio a requisição POST acervoartegrafica com tombo duplicado', function () {
  const payload = { ...montarPayload(), codigo: codigoCriado }

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 601 não criando acervoartegrafica com tombo duplicado', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(601)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include("Registro 'Tombo' duplicado")
  })
})

// Não criar acervo arte gráfica com largura inválida
Quando('envio a requisição POST acervoartegrafica com largura inválida', function () {
  const payload = { ...montarPayload(), largura: 'abc' }

  enviarPost(payload, `Bearer ${token}`).as('response')
})

Então('retorna o status 601 não criando acervoartegrafica com largura inválida', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(601)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens[0]).to.contain("Largura")
  })
})

// Não criar acervo arte gráfica sem autenticação
Quando('tento a requisição POST acervoartegrafica', function () {
  enviarPost(montarPayload(), 'Bearer token_invalido').as('response')
})

Então('retorna o status 401 sem criar acervoartegrafica', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(401)
  })
})

// Excluir o acervo arte gráfica
Quando('envio uma requisição DELETE para limpar acervoartegrafica', function () {
  cy.request({
    method: 'DELETE',
    url: Cypress.config('baseUrl') + `${URL}/${this.idAcervoArteGrafica}`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('deleteResponse')
})

Então('retorna o status 200 limpando acervoartegrafica', function () {
  cy.get('@deleteResponse').then((response) => {
    expect(response.status, JSON.stringify(response.body)).to.eq(200)
    expect(response.body).to.eq(true)
  })
})
