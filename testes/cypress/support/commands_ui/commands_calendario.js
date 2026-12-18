import Calendario_Localizadores from '../locators/calendario_locators'

const calendario_localizadores = new Calendario_Localizadores()

const dataAtual = new Date()

const meses = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro'
]

const mesAtual = meses[dataAtual.getMonth()]
const diaAtual = dataAtual.getDate().toString()
const TIPO_EVENTO_SUSPENSAO = 3

Cypress.Commands.add('acessar_calendario', () => {
  cy.contains(
  calendario_localizadores.menu_gestao(), 'Gestão', { timeout: 10000 })
  .should('be.visible')
  .click()

  cy.contains(
    calendario_localizadores.menu_calendario(), 'Calendário', { timeout: 10000 })
  .should('be.visible')
  .click()

  cy.url({ timeout: 10000 }).should('include', 'gestao/calendario')
  cy.get('body').should('contain.text', 'Calendário de visitas')
})

const selecionar_dia_atual = () => {
  cy.contains(
    calendario_localizadores.mes_calendario(), mesAtual, { timeout: 30000 })
    .should('be.visible')
    .click()

  cy.intercept('GET', '**/v1/Evento/detalhes-dia*').as('detalhesDia')

  cy.get(calendario_localizadores.dia_calendario(), { timeout: 10000 })
    .contains(new RegExp(`^${diaAtual}$`))
    .should('be.visible')
    .click()

  // Enquanto o detalhe do dia não carrega, a tela mostra "Incluir suspensão"
  // mesmo que já exista registro; a resposta da API é a fonte confiável.
  return cy.wait('@detalhesDia', { timeout: 30000 }).then(({ response }) => {
    const eventos = Array.isArray(response?.body) ? response.body : []
    return eventos.some((evento) => evento.tipoId === TIPO_EVENTO_SUSPENSAO)
  })
}

const incluir_suspensao = () => {
  cy.contains('button', 'Incluir suspensão', { timeout: 10000 })
    .should('be.visible')
    .click()

  cy.get(calendario_localizadores.campo_justificativa(), { timeout: 10000 })
    .should('be.visible')
    .clear()
    .type('Teste automatizado')

  cy.get(calendario_localizadores.btn_salvar(), { timeout: 10000 })
    .should('be.visible')
    .click()
}

// Garante que exista uma suspensão no dia atual e deixa o dia selecionado
const garantir_suspensao_no_dia_atual = () => {
  selecionar_dia_atual().then((existeSuspensao) => {
    if (!existeSuspensao) {
      incluir_suspensao()

      cy.get(calendario_localizadores.msg_sucesso(), { timeout: 30000 })
        .should('be.visible')
        .and('contain.text', 'A suspensão foi inserida com sucesso!')
    }

    cy.get(calendario_localizadores.btn_excluir(), { timeout: 30000 })
      .should('be.visible')
  })
}

Cypress.Commands.add('cadastrar_calendario', () => {
  selecionar_dia_atual().then((existeSuspensao) => {
    // Sobra de execução anterior: remove para que o cadastro parta do dia sem suspensão
    if (existeSuspensao) {
      cy.get(calendario_localizadores.btn_excluir(), { timeout: 10000 })
        .should('be.visible')
        .click()

      cy.get(calendario_localizadores.btn_confirmar_exclusao(), { timeout: 10000 })
        .should('be.visible')
        .click()

      cy.get(calendario_localizadores.msg_sucesso(), { timeout: 30000 })
        .should('be.visible')
        .and('contain.text', 'A suspensão foi excluída com sucesso!')

      cy.contains('button', 'Incluir suspensão', { timeout: 30000 })
        .should('be.visible')
    }

    incluir_suspensao()
  })
})

Cypress.Commands.add('validar_cadastro_calendario', () => {
  cy.get(calendario_localizadores.msg_sucesso())
  .should('be.visible')
  .and('contain.text', 'A suspensão foi inserida com sucesso!')
})

Cypress.Commands.add('excluir_calendario', () => {
  garantir_suspensao_no_dia_atual()

  cy.get(calendario_localizadores.btn_excluir(), { timeout: 10000 })
    .should('be.visible')
    .click()

  cy.get(calendario_localizadores.btn_confirmar_exclusao(), { timeout: 10000 })
    .should('be.visible')
    .click()
})

Cypress.Commands.add('validar_exclusao_calendario', () => {
  cy.get(calendario_localizadores.msg_sucesso())
  .should('be.visible')
  .and('contain.text', 'A suspensão foi excluída com sucesso!')
})

Cypress.Commands.add('tentar_cadastrar_calendario', () => {
  // O dia precisa ter suspensão; a tela então não oferece "Incluir suspensão"
  garantir_suspensao_no_dia_atual()
})

Cypress.Commands.add('validar_cadastro_calendario_inserido', () => {
  cy.get(calendario_localizadores.btn_excluir())
    .should('be.visible')

  cy.contains('button', 'Incluir suspensão')
    .should('not.exist')
})

Cypress.Commands.add('consultar_calendario', () => {
  cy.contains(
    calendario_localizadores.mes_calendario(), mesAtual, { timeout: 30000 })
    .should('be.visible')
    .click()

  cy.get(calendario_localizadores.dia_calendario(), { timeout: 10000 })
    .contains(new RegExp(`^${diaAtual}$`))
    .should('be.visible')
    .click()
})

Cypress.Commands.add('validar_consulta_calendario', () => {
  cy.get(calendario_localizadores.texto_input_justificativa())
  .should('be.visible')  
})

Cypress.Commands.add('cancelar_calendario', () => {
  garantir_suspensao_no_dia_atual()

  cy.get(calendario_localizadores.btn_excluir(), { timeout: 10000 })
    .should('be.visible')
    .click()

  cy.get(calendario_localizadores.btn_cancelar(), { timeout: 10000 })
    .should('be.visible')
    .click()
})

Cypress.Commands.add('validar_cancelar_calendario', () => {
  cy.get(calendario_localizadores.btn_excluir())
  .should('be.visible')  
})