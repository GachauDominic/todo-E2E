describe.skip('todo app spec', () => {
  beforeEach(()=>{
    cy.visit('/')
  })
  
  it('contains correct welcome text', () => {
    cy.get('[data-test="welcome-header"]').contains(/welcome to todopro!/i)
    
    cy.getDataTest('welcome-header').should('contain.text', 'Welcome to TodoPro!')
  })
  
  it('mobile harmburger menu works', ()=>{
    cy.getDataTest('mobile-menu-bars').click()

    cy.getDataTest('todo-ul-menu').should('be.visible')

    // verify all ul list items are present
    cy.getDataTest('todo-ul-menu').as('mobile-ul')
    .within(()=>{
      cy.contains('Home')
      cy.contains('About')
      cy.contains('Register')
      cy.contains('Login')
    })

  })
})

describe('todo app spec', () => {
  beforeEach(()=>{
    cy.visit('/')
  })
})