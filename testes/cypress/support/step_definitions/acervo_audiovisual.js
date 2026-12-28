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

const URL = '/api/v1/AcervoAudiovisual'
const SUPORTE_AUDIOVISUAL_VHS = 264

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

// O tombo (codigo) precisa ser único e é obrigatório para a API
let codigoCriado

const novoPayload = () => {
  const sufixo = gerarSufixo()

  return {
    titulo: `teste-automacao-audiovisual-${sufixo}`,
    ano: '2024',
    suporteId: SUPORTE_AUDIOVISUAL_VHS,
    codigo: `AUTO-AV-${sufixo}`
  }
}

Dado('que possuo um token de acesso', function () {
  expect(Boolean(token), 'token de acesso foi informado').to.be.true
})

Dado('que não possuo um token de acesso', function () {
})

// Criar cadastro de acervo audiovisual
Quando('envio uma requisição POST acervoaudiovisual', function () {
  const payload = novoPayload()
  codigoCriado = payload.codigo

  cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: payload,
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 200 criando acervoaudiovisual', function () {
  cy.get('@response').then((response) => {
    expect(response.status, JSON.stringify(response.body)).to.eq(200)

    const id = response.body

    cy.log(`acervoId criado: ${id}`)

    expect(id).to.be.a('number').and.to.be.greaterThan(0)

    this.idAcervoAudiovisual = id
  })
})

// Não criar acervo audiovisual sem título
Quando('envio a requisição POST acervoaudiovisual sem título', function () {
  const { titulo, ...payload } = novoPayload()

  cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: payload,
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 422 não criando acervoaudiovisual sem título', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include('É necessário informar o título do acervo')
  })
})

// Não criar acervo audiovisual sem ano
Quando('envio a requisição POST acervoaudiovisual sem ano', function () {
  const { ano, ...payload } = novoPayload()

  cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: payload,
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 422 não criando acervoaudiovisual sem ano', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include('É necessário informar o ano do acervo')
  })
})

// Não criar acervo audiovisual sem suporte
Quando('envio a requisição POST acervoaudiovisual sem suporte', function () {
  const { suporteId, ...payload } = novoPayload()

  cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: payload,
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 422 não criando acervoaudiovisual sem suporte', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include('O identificador do suporte do acervo audiovisual deve ser maior que zero')
  })
})

// Não criar acervo audiovisual com tombo duplicado
Quando('envio a requisição POST acervoaudiovisual com tombo duplicado', function () {
  const payload = { ...novoPayload(), codigo: codigoCriado }

  cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: payload,
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 601 não criando acervoaudiovisual com tombo duplicado', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(601)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include("Registro 'Tombo' duplicado")
  })
})

// Não criar acervo audiovisual sem autenticação
Quando('tento a requisição POST acervoaudiovisual', function () {
  cy.request({
    method: 'POST',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      Authorization: 'Bearer token_invalido'
    },
    body: novoPayload(),
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 401 sem criar acervoaudiovisual', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(401)
  })
})

// Retornar acervo audiovisual por id
Quando('envio uma requisição GET com id acervoaudiovisual', function () {
  cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + `${URL}/${this.idAcervoAudiovisual}`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 200 do id acervoaudiovisual', function () {
  cy.get('@response').then((response) => {
    expect(response.status, JSON.stringify(response.body)).to.eq(200)
    expect(response.body).to.have.property('acervoId', this.idAcervoAudiovisual)
    expect(response.body).to.have.property('id').and.to.be.a('number')
    expect(response.body).to.have.property('titulo').and.to.be.a('string').and.not.be.empty
    expect(response.body).to.have.property('codigo', codigoCriado)
    expect(response.body).to.have.property('ano', '2024')
    expect(response.body).to.have.property('suporteId', SUPORTE_AUDIOVISUAL_VHS)
    expect(response.body).to.have.property('tipoAcervoId').and.to.be.a('number')
    expect(response.body).to.have.property('auditoria')

    this.idDetalheAcervoAudiovisual = response.body.id
  })
})

// Não retornar acervo audiovisual com id inválido
Quando('envio a requisição GET com id inválido acervoaudiovisual', function () {
  cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + `${URL}/abc`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 422 sem id válido acervoaudiovisual', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens[0]).to.eq("The value 'abc' is not valid.")
  })
})

// Não retornar acervo audiovisual por id sem autenticação
Quando('tento a requisição GET com id acervoaudiovisual', function () {
  cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + `${URL}/${this.idAcervoAudiovisual}`,
    headers: {
      accept: 'text/plain',
      Authorization: 'Bearer token_invalido'
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 401 sem id acervoaudiovisual', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(401)
  })
})

// Alterar o acervo audiovisual
Quando('envio uma requisição PUT acervoaudiovisual', function () {
  this.tituloAlterado = `teste-automacao-audiovisual-alterado-${gerarSufixo()}`

  cy.request({
    method: 'PUT',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: {
      id: this.idDetalheAcervoAudiovisual,
      acervoId: this.idAcervoAudiovisual,
      titulo: this.tituloAlterado,
      ano: '2025',
      suporteId: SUPORTE_AUDIOVISUAL_VHS,
      codigo: codigoCriado
    },
    failOnStatusCode: false
  }).as('putAcervoAudiovisual')
})

Então('retorna o status 200 alterando acervoaudiovisual', function () {
  cy.get('@putAcervoAudiovisual').then((response) => {
    expect(response.status, JSON.stringify(response.body)).to.eq(200)
    expect(response.body).to.have.property('acervoId', this.idAcervoAudiovisual)
    expect(response.body).to.have.property('titulo', this.tituloAlterado)
    expect(response.body).to.have.property('ano', '2025')
    expect(response.body.auditoria).to.have.property('alteradoEm').and.not.be.null
  })
})

// Não alterar acervo audiovisual sem id
Quando('envio uma requisição PUT acervoaudiovisual sem id', function () {
  cy.request({
    method: 'PUT',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: {
      acervoId: this.idAcervoAudiovisual,
      titulo: 'Teste automatizado',
      ano: '2025',
      suporteId: SUPORTE_AUDIOVISUAL_VHS,
      codigo: codigoCriado
    },
    failOnStatusCode: false
  }).as('putAcervoAudiovisual')
})

Então('retorna o status 422 não alterando acervoaudiovisual sem id', function () {
  cy.get('@putAcervoAudiovisual').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
  })
})

// Não alterar acervo audiovisual sem título
Quando('envio uma requisição PUT acervoaudiovisual sem título', function () {
  cy.request({
    method: 'PUT',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      'content-type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: {
      id: this.idDetalheAcervoAudiovisual,
      acervoId: this.idAcervoAudiovisual,
      ano: '2025',
      suporteId: SUPORTE_AUDIOVISUAL_VHS,
      codigo: codigoCriado
    },
    failOnStatusCode: false
  }).as('putAcervoAudiovisual')
})

Então('retorna o status 422 não alterando acervoaudiovisual sem título', function () {
  cy.get('@putAcervoAudiovisual').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens).to.include('É necessário informar o título do acervo')
  })
})

// Não alterar acervo audiovisual sem autenticação
Quando('tento a requisição PUT acervoaudiovisual', function () {
  cy.request({
    method: 'PUT',
    url: Cypress.config('baseUrl') + URL,
    headers: {
      accept: 'text/plain',
      Authorization: 'Bearer token_invalido'
    },
    body: {
      id: this.idDetalheAcervoAudiovisual,
      acervoId: this.idAcervoAudiovisual,
      titulo: 'Teste automatizado',
      ano: '2025',
      suporteId: SUPORTE_AUDIOVISUAL_VHS,
      codigo: codigoCriado
    },
    failOnStatusCode: false
  }).as('putAcervoAudiovisual')
})

Então('retorna o status 401 sem alterar acervoaudiovisual', function () {
  cy.get('@putAcervoAudiovisual').then((response) => {
    expect(response.status).to.eq(401)
  })
})

// Não deletar acervo audiovisual sem autenticação
Quando('tento a requisição DELETE acervoaudiovisual', function () {
  cy.request({
    method: 'DELETE',
    url: Cypress.config('baseUrl') + `${URL}/${this.idAcervoAudiovisual}`,
    headers: {
      accept: 'text/plain',
      Authorization: 'Bearer token_invalido'
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 401 sem deletar acervoaudiovisual', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(401)
  })
})

// Não deletar acervo audiovisual sem id
Quando('envio uma requisição DELETE acervoaudiovisual sem id', function () {
  cy.request({
    method: 'DELETE',
    url: Cypress.config('baseUrl') + `${URL}/`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 405 não deletando acervoaudiovisual sem id', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(405)
  })
})

// Não deletar acervo audiovisual com id inválido
Quando('envio a requisição DELETE com id inválido acervoaudiovisual', function () {
  cy.request({
    method: 'DELETE',
    url: Cypress.config('baseUrl') + `${URL}/abc`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 422 não deletando acervoaudiovisual com id inválido', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(422)
    expect(response.body).to.have.property('existemErros', true)
    expect(response.body).to.have.property('mensagens').that.is.an('array').and.not.empty
    expect(response.body.mensagens[0]).to.eq("The value 'abc' is not valid.")
  })
})

// Deletar o acervo audiovisual
Quando('envio uma requisição DELETE acervoaudiovisual', function () {
  cy.request({
    method: 'DELETE',
    url: Cypress.config('baseUrl') + `${URL}/${this.idAcervoAudiovisual}`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('deleteResponse')
})

Então('retorna o status 200 excluindo acervoaudiovisual', function () {
  cy.get('@deleteResponse').then((response) => {
    expect(response.status, JSON.stringify(response.body)).to.eq(200)
    expect(response.body).to.eq(true)
  })
})
