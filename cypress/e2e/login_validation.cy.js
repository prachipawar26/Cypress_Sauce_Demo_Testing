describe('Login Validation', () => {

  beforeEach(() => {
    // Visiting the website
    cy.visit('https://www.saucedemo.com/');
  });

  it('Full login and logout flow', () => {
    cy.get('.login_logo').should('be.visible');
    cy.contains('Swag Labs').should('be.visible'); // use '.' for multiple word commands
    cy.get('[data-test="username"]').should('exist');
    cy.get('[data-test="password"]').should('exist');
    cy.get('[data-test="login-button"]').should('exist');

    // Entering invalid credentials - should fail
    cy.get('[data-test="username"]').type('invalid_standard_user')
    cy.get('[data-test="password"]').type('invalid_secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Verifying error message
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Username and password do not match');

    cy.get('[data-test="username"]').clear()

    // Entering valid credentials
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').clear().type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Verify successful login
    cy.url().should('include', '/inventory.html');
    cy.xpath("//div[@data-test='inventory-list']").should('be.visible');
    cy.get('.inventory_list').should('be.visible'); // getting the element by class 
    cy.get('.title').should('contain', 'Products');

    cy.wait(1000) // waiting for 1s

    // Logout validation
    cy.get('#react-burger-menu-btn').click(); // getting element bu id
    cy.get('#logout_sidebar_link').click();

    // Verify logout
    cy.url().should('eq', 'https://www.saucedemo.com/');

  });
});