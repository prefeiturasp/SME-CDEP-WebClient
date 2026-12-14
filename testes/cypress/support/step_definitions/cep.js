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

Dado('que possuo um token de acesso', function () {
  expect(Boolean(token), 'token de acesso foi informado').to.be.true
})

// Buscar dados com CEP válido
Quando('envio uma requisição GET com CEP válido', function () { 
  return cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + `/api/v1/cep/${Cypress.env('CEP_VALIDO')}`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 200 de confirmação da busca', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(200)
    expect(response.body).to.include.all.keys(
      'uf',
      'cep',
      'bairro',
      'logradouro',
      'localidade'
    )
    expect(response.body.uf).to.be.a('string').and.have.length(2)
    expect(response.body.cep).to.be.a('string')
    expect(response.body.cep.replace(/\D/g, '')).to.eq(
      String(Cypress.env('CEP_VALIDO')).replace(/\D/g, '')
    )
    expect(response.body.bairro).to.be.a('string')
    expect(response.body.logradouro).to.be.a('string')
    expect(response.body.localidade).to.be.a('string')
  })
})

// CEP informado deve ser inválido
Quando('envio uma requisição GET com CEP inválido', function () { 
  return cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + `/api/v1/cep/${Cypress.env('CEP_INVALIDO')}`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('retorna o status 204 que não foi possível buscar os dados', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(204)
  })
})

// CEP em formato inválido
Quando('envio uma requisição GET com CEP em formato inválido', function () {
  return cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + '/api/v1/cep/123',
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

// CEP deve ser informado para busca
Quando('tento a requisição GET para o endpoint buscar sem o cep', function () { 
  return cy.request({
    method: 'GET',
    url: Cypress.config('baseUrl') + `/api/v1/cep/`,
    headers: {
      accept: 'text/plain',
      Authorization: `Bearer ${token}`
    },
    failOnStatusCode: false
  }).as('response')
})

Então('não realiza a consulta retornando o status 404', function () {
  cy.get('@response').then((response) => {
    expect(response.status).to.eq(404)
  })
})
