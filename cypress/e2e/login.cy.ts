
// login as admin
describe("login as Admin functionality", ()=>{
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

    cy.url()
      .should('include', '/admin/dashboard/todos').as('adminDashboardUrl')

    // assert we are in the admin dashboard  
    cy.get('body').should("contain.text", "Welcome to your Admin Dashboard")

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

// login as user
describe.skip("login as user functionality", ()=>{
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
    //   .type(`pwai@example.com`)

    // // get the password input
    // cy.getDataTest('login-password-input').as('login-passInput')
    // cy.get('@login-passInput')
    //   .should("be.visible")
    //   .should("have.attr", 'type', 'password')
    //   .type('pwai123')
    //   .wait(1500)
    
    // // get login submit btn
    // cy.getDataTest('login-submit-btn')
    //   .as('login-submitnBtn')
    //   .should("be.visible")
    //   .click()
    //   .wait(3000)
    //   .click()

    cy.loginAsUser('pwai@example.com', 'pwai123')

    cy.url()
      .should('include', '/user/dashboard/todos').as('userDashboardUrl')

    // assert we are in the user dashboard  
    cy.get('body').should("contain.text", "Welcome to your User Dashboard")
      .wait(2000)

  })

  // wrong pass
  it("should not login with wrong credentials", ()=>{
    cy.loginAsUser('pwai@example.com', '09657876')
    cy.contains(/login failed. please check your credentials and try again/i).wait(2000)
  })

  // wrong | non-existing email
  it("should not login with non-existing email", ()=>{
    cy.loginAsUser('nonexisting@example.com', '09657876')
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