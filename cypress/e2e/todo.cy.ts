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

describe('todo CRUD tests', () => {
  beforeEach(()=>{
    cy.loginAsAdmin('dommaish@example.com', '123456')
  })
  const todoName = 'Learn QA test cases'

  it("should creade a todo via the UI of the admin dashboard", ()=>{
    cy.getDataTest('create-todo-btn').click().wait(2000)
      
    cy.getDataTest('create-todo-dialog-box')
      .should('be.visible')
      .contains('Create New Todo')
      // .pause()
    
    cy.getDataTest('todo-name-input')
      .should('be.visible')
      .type(todoName)

    cy.getDataTest('todo-description-input')
      .should('be.visible')
      .type('Learn on writing test cases as one of the best practices in QA')

    cy.getDataTest('todo-userId-input')
      .should('be.visible')
      .type('117')

    cy.getDataTest('todo-date-input')
      .should('be.visible')
      .type('2026-08-12')

    cy.getDataTest('todo-status-complete')
      .should('be.visible')

    cy.getDataTest('todo-status-pending')
      .should('be.visible')
      // .pause()
      .click()

    cy.getDataTest('create-todo-submit-btn')
      .should('be.visible')
      .click()

    cy.getDataTest('create-todo-close-btn')
      .should('be.visible')
    
    cy.wait(5000)
  })

  // delete a todo
  it("should delete a todo", ()=>{
    // spy on the delete request
    cy.intercept('DELETE', '/todo/*').as('deleteTodo')

    cy.contains('tr', todoName).within(()=>{
      cy.getDataTest('delete-todo-btn').click()
    })

    cy.getDataTest('confirm-todo-deletion')
      .should('be.visible')
      .click()
    
    cy.wait('@deleteTodo')
  })

  // update a todo
  it("should update a todo", ()=>{
    cy.intercept('PATCH', '/todo/*').as('updateTodo')

    cy.contains('tr', todoName).within(()=>{
      cy.getDataTest('update-todo-btn')
        .click()
        .wait(2200)

    })

    cy.getDataTest('update-todo-dialog-box')
      .contains('Update Todo')

    // cy.getDataTest('update-todo-name-input')
    //   .should('be.visible')
    //   .clear()
    //   .type('Hello new world')
    
    cy.getDataTest('update-todo-status-complete')
      .should('be.visible')
      .click()
      // .pause()

    cy.getDataTest('update-todo-status-pending')
      .should('be.visible')
      .click()

    cy.getDataTest('reject-update-todo-close-btn')
      .should('be.visible')
      // .click()  
      
    cy.getDataTest('confirm-update-todo-submit-btn')
      .should('be.visible')
      .click()

    // cy.wait('@updateTodo')
    
  })
  
})