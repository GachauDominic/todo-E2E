const email = process.env.TODO_ADMIN_EMAIL as string

describe("login functionality", ()=>{
  beforeEach(()=>{
    cy.visit('/login')
    cy.viewport(1080, 920)
  })

  it("should login with valid credentials", ()=>{
    // cy.contains(/login to your account/i).should('be.visible')

    // // get the email input
    // cy.getDataTest('login-email-input').as('login-emailInput')
    // cy.get('@login-emailInput')
    //   .should('be.visible')
    //   .should('have.attr', 'type', 'email')
    //   .type(`dommaish@example.com`)

    // // get the password input
    // cy.getDataTest('login-password-input').as('login-passInput')
    // cy.get('@login-passInput')
    //   .should("be.visible")
    //   .should("have.attr", 'type', 'password')
    //   .type('123456')
    //   .wait(1500)
    
    // // get login submit btn
    // cy.getDataTest('login-submit-btn')
    //   .as('login-submitnBtn')
    //   .should("be.visible")
    //   .click()
    //   .wait(3000)
    //   .click()

    cy.loginAsAdmin('dommaish@example.com', '123456')
    cy.url().should('include', '/admin/dashboard/todos')

  })

  it.skip("should not login with wrong credentials", ()=>{
    cy.loginAsAdmin('dommaish@example.com', '09657876')
  })
})