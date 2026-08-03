describe("signup test", ()=>{
  beforeEach(()=>{
    cy.visit('/register')
    cy.viewport(1280, 920)

  })

  it("should signup with valid credentials", ()=>{
    // mock the signup with the cypress intercept 
    // intercept is similar to the jest mock function 
    cy.intercept('POST', '/auth/register', {
      statusCode: 201,
      body: {
        message: "Registration successful! Please check your email to verify your account.",
        user: {"id": 133,
          "firstName": "new",
          "lastName": "test user",
          "email": "testuser@example.com",
          "password": "testuser123",
          "role": "user",
          "isVerified": true
        }
      }
    }).as('signup')
    cy.get('@signup')
    cy.getDataTest('signup-field')
      .should('be.visible')
      .within(()=>{
      cy.contains(/account registration/i)
      cy.getDataTest("signup-firstName")
      cy.getDataTest("signup-lastName")
      cy.getDataTest("signup-email")
      cy.getDataTest("signup-password")
      cy.getDataTest("signup-confirmPassword")
    })

    cy.getDataTest("signup-firstName")
      .type('new')

    cy.getDataTest("signup-lastName")
      .type('test user')
      
    
    cy.getDataTest("signup-email")
      .should('have.attr', 'type', 'email')
      .type('testuser@example.com')
      

    cy.getDataTest("signup-password")
      .should('have.attr', 'type', 'password')
      .type('testuser123')

    cy.getDataTest("signup-confirmPassword")
      .should('have.attr', 'type', 'password')
      .type('testuser123')

    cy.getDataTest("register-btn")
      .should('have.attr', 'type', 'submit')
      .should('not.be.disabled')
      .click()
      .wait(2000)

    // await the response to happen
    cy.wait('@signup')
      .then((interception)=>{
        expect(interception.response?.statusCode).to.eq(201)

        expect(interception.request.body).to.deep.include({
          "firstName": "new",
          "lastName": "test user",
          "email": "testuser@example.com",
          "password": "testuser123",
          "confirmPassword": "testuser123",
        })
      })
      
    cy.url().should('include', '/register/verify')
  })

  it("should demand validation on empty input fields", ()=>{
    cy.getDataTest('register-btn')
      .should('have.attr', 'type', 'submit')
      .should('not.be.disabled')
      .click()
    
    cy.contains(/First name is required/i)
    cy.contains(/Last name is required/i)
    cy.contains(/Email is required/i)
    cy.contains(/Min 6 characters/i)
    cy.contains(/Confirm password is required/i)
  })

  it("should reject non-matching passwords", ()=>{
    cy.getDataTest('signup-field')
      .should('be.visible')
      .within(()=>{
      cy.contains(/account registration/i)
      cy.getDataTest("signup-firstName")
      cy.getDataTest("signup-lastName")
      cy.getDataTest("signup-email")
      cy.getDataTest("signup-password")
      cy.getDataTest("signup-confirmPassword")
    })

    cy.getDataTest("signup-firstName")
      .type('new')

    cy.getDataTest("signup-lastName")
      .type('test user')
    
    cy.getDataTest("signup-email")
      .should('have.attr', 'type', 'email')
      .type('testuser@example.com')

    cy.getDataTest("signup-password")
      .should('have.attr', 'type', 'password')
      .type('testuser123')

    cy.getDataTest("signup-confirmPassword")
      .should('have.attr', 'type', 'password')
      .type('dontmatch123')

    cy.getDataTest('register-btn')
      .should('have.attr', 'type', 'submit')
      .should('not.be.disabled')
      .click()
      
    cy.contains(/Passwords must match/i)
  })

})