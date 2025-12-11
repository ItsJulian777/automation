describe('Login Page', () => {
  it('Test case 1', () => {
    cy.visit('https://automationexercise.com/login');

    cy.get('[data-qa="login-email"]').type('julian030445@gmail.com');

    cy.get('[data-qa="login-password"]').type('Julian123');

    cy.get('[data-qa="login-button"]').click();

    cy.get('.shop-menu li a')
      .last()
      .should('have.text', ' Logged in as julian');

    cy.get("li [href='/logout']").should('have.text', ' Logout');
  });
});
