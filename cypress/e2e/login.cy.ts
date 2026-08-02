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

  // wrong pass
  it("should not login with wrong credentials", ()=>{
    cy.loginAsAdmin('dommaish@example.com', '09657876')
    cy.contains(/login failed. please check your credentials and try again/i).wait(2000)
  })

  // wrong | non-existing email
  it("should not login with non-existing email", ()=>{
    cy.loginAsAdmin('nonexisting@example.com', '09657876')
    cy.contains(/login failed. please check your credentials and try again/i)
  })

  // null values & clicking submit btn
   it("should demand valid inputs", ()=>{
    cy.visit('/login')
    cy.getDataTest('login-submit-btn')
      .should("be.visible")
      .should("have.attr", 'type', 'submit')
      .should("contain.text", "Login")
      .should("not.be.disabled")
      .click()
    cy.contains(/email is required/i)
    cy.contains(/min 6 characters/i)
  })

})