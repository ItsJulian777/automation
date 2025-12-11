describe('Realizar pedido', () => {
    it('Test case 4', () => {
        cy.visit('https://automationexercise.com');
        cy.get('a[href="/login"]').click();
        cy.get('[data-qa="login-email"]').type('julian030445@gmail.com');
        cy.get('[data-qa="login-password"]').type('Julian123');
        cy.get('[data-qa="login-button"]').click();
        cy.get('a[href="/products"]').click();
        cy.contains('.productinfo', 'Blue Top')
            .scrollIntoView()
            .trigger('mouseenter');

        cy.wait(1000);

        cy.contains('.productinfo', 'Blue Top')
            .find('.add-to-cart')
            .click();

        cy.wait(1000);

        cy.get('button[data-dismiss="modal"]').click();
        cy.contains('.productinfo', 'Sleeveless Dress')
            .find('.add-to-cart')
            .click();

        cy.wait(1000);

        cy.get('button[data-dismiss="modal"]').click();
        cy.get('a[href="/view_cart"]').eq(0).click();
        cy.contains('a', 'Proceed To Checkout').click();
        cy.get('textarea[name="message"]').type('Automation');
        cy.get('a[href="/payment"]').click();
        cy.get('input[data-qa="name-on-card"]').type('Julian QA');
        cy.get('input[data-qa="card-number"]').type('5334356655544');
        cy.get('input[data-qa="cvc"]').type('201');
        cy.get('input[data-qa="expiry-month"]').type('12');
        cy.get('input[data-qa="expiry-year"]').type('2030');
        cy.get('button[data-qa="pay-button"]').click();
        cy.get('p').should('contain.text', 'Congratulations! Your order has been confirmed!');

    });
});