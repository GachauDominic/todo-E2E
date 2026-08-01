import { equal } from "assert"

describe('navigate the navigation bar', ()=>{
  beforeEach(()=>{
    cy.visit('/')
    cy.viewport(1280, 720)

  })

  it('should visit multiple pages', ()=>{
    cy.location('pathname').should('equal', '/')

    cy.getDataTest('welcome-header').should('contain.text', 'Welcome to TodoPro!')

    cy.getDataTest('desktop-nav-about').as('desktop-about')
    cy.get('@desktop-about').click().wait(2000)
    // .contains(/About TodoPro/i, {timeout: 6500})
    cy.location('pathname').should('equal', '/about')
    cy.contains('About TodoPro', {timeout: 6500}).wait(2000)

    cy.visit('/')
  })
})