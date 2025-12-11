describe('registrar usuario', () => {
  it('Test case 3', () => {
    cy.visit('https://automationexercise.com');

    cy.get('a[href="/login"]').click();

    cy.get('input[data-qa="signup-name"]').type('julian');
    cy.get('input[data-qa="signup-email"]').type('julian@test5.com');

    cy.get('button[data-qa="signup-button"]').click();
    cy.get('input[name="title"]').eq(0).click();
    cy.get('input[data-qa="password"]').type('julian');

    cy.get('select[data-qa="days"]').select('3');
    cy.get('select[data-qa="months"]').select('Month');
    cy.get('select[data-qa="years"]').select('2003');

    cy.get('input[data-qa="first_name"]').type('julian');
    cy.get('input[data-qa="last_name"]').type('for');
    cy.get('input[data-qa="address"]').type('Nel 1 # 3');

    cy.get('select[data-qa="country"]').select('Canada');
    cy.get('input[data-qa="state"]').type('norte');
    cy.get('input[data-qa="city"]').type('nw york');

    cy.get('input[data-qa="zipcode"]').type('540001');
    cy.get('input[data-qa="mobile_number"]').type('5445454');

    cy.get('button[data-qa="create-account"]').click();
    cy.get('[data-qa="account-created"]').should('have.text', 'Account Created!');
  });
});
